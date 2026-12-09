# OCI image: copyparty from this tree and the parts of its runtime closure it
# loads. Drop-in for copyparty/ac: same config entrypoint, /w for data, /cfg
# for config. Everything except copyparty comes from the binary cache;
# nothing is recompiled.
#
# The closure of python and ffmpeg-headless holds a shell, coreutils, systemd
# tools and others, because data files of some libraries reference them. The
# closure is copied into the image and every executable except copyparty,
# python and ffmpeg/ffprobe is deleted, along with headers, static libs,
# docs and python's build/test files. scripts/docker/fork-smoketest.sh checks
# the result.
{
  lib,
  dockerTools,
  makeBinaryWrapper,
  closureInfo,
  runCommand,
  python3,
  ffmpeg-headless,
  copypartyFlake ? null,
}:
let
  ffmpeg = ffmpeg-headless;

  copyparty =
    (python3.pkgs.callPackage ../copyparty {
      stable = false;
      inherit copypartyFlake ffmpeg;
      withHashedPasswords = true; # argon2 hashes in accounts, if ah-alg is set
      withThumbnails = true;
      withMediaProcessing = true; # ffmpeg: video/audio thumbnails, media tags (e2ts)
      withZeroMQ = false;
      withFTP = false;
    }).overridePythonAttrs
      (old: {
        # fusepy is only for the partyfuse client; ffmpeg is needed on PATH, not as a python dep
        dependencies = builtins.filter (
          d: !(lib.elem (lib.getName d) [ "fusepy" (lib.getName ffmpeg) ])
        ) old.dependencies;
        # binary wrapper instead of a bash script
        nativeBuildInputs = (old.nativeBuildInputs or [ ]) ++ [ makeBinaryWrapper ];
        makeWrapperArgs = [
          "--prefix"
          "PATH"
          ":"
          (lib.makeBinPath [ ffmpeg ])
        ];
      });

  keep = [
    "${copyparty}/bin/copyparty"
    "${copyparty}/bin/.copyparty-wrapped"
    "${python3}/bin/${python3.executable}"
    "${lib.getBin ffmpeg}/bin/ffmpeg"
    "${lib.getBin ffmpeg}/bin/ffprobe"
  ];

  closure = closureInfo { rootPaths = [ copyparty ]; };

  rootfs = runCommand "copyparty-rootfs" { } ''
    mkdir -p $out/nix/store
    xargs cp -a -t $out/nix/store < ${closure}/store-paths
    chmod -R u+w $out
    cd $out/nix/store

    keep="${lib.concatMapStringsSep " " (p: "." + lib.removePrefix "/nix/store" p) keep}"
    for k in $keep; do mv $k $k.keep; done
    find . -mindepth 2 -maxdepth 2 \( -name bin -o -name sbin -o -name libexec \) -prune \
      -exec find {} ! -type d ! -name '*.keep' -delete \;
    for k in $keep; do mv $k.keep $k; done

    find . -mindepth 2 -maxdepth 2 \( -name include -o -name share -o -name etc -o -name nix-support \) -prune \
      -exec rm -r {} +
    find . \( -path '*/lib/pkgconfig' -o -path '*/lib/cmake' -o -path '*/lib/systemd' \
      -o -path '*/lib/udev' \) -prune -exec rm -r {} +
    find . \( -name '*.a' -o -name '*.la' -o -name '*.o' \) -delete
    # bash's loadable builtins, libv4l's helper programs for old webcams
    find . \( -path '*/lib/bash' -o -path '*/lib/libv4l/*-decomp' \) -prune -exec rm -r {} +
    # scripts and data files in lib/ are never run
    find . -path '*/lib/*' -type f -perm -u+x ! -name '*.so' ! -name '*.so.*' -exec chmod a-x {} +

    py=./$(basename ${python3})/lib/${python3.libPrefix}
    rm -r $py/config-* $py/{test,idlelib,tkinter,turtledemo,ensurepip,pydoc_data}
    find . -type d -empty -delete
  '';

  initcfg = builtins.toFile "initcfg" ''
    [global]
      chdir: /w
      no-crt

    % /cfg
  '';
in
dockerTools.buildLayeredImage {
  name = "copyparty";
  tag = "latest";
  # the pruned copy is the whole image; the original store paths stay out
  includeStorePaths = false;
  extraCommands = ''
    cp -a ${rootfs}/nix .
    mkdir -m 0755 z
    cp ${initcfg} z/initcfg
    mkdir -m 0777 w cfg state
    mkdir -m 1777 tmp
  '';
  config = {
    Entrypoint = [
      (builtins.unsafeDiscardStringContext "${copyparty}/bin/copyparty")
      "-c"
      "/z/initcfg"
    ];
    WorkingDir = "/state";
    Env = [ "XDG_CONFIG_HOME=/cfg" ];
    ExposedPorts."3923/tcp" = { };
    Labels."org.opencontainers.image.source" = "https://github.com/nilsherzig/copyparty";
  };
  passthru = { inherit copyparty rootfs; };
}
