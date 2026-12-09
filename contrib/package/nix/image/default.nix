# OCI image: copyparty from this tree and its runtime closure, nothing else
# (no shell, no coreutils). Drop-in for copyparty/ac: same config entrypoint,
# /w for data, /cfg for config.
{
  lib,
  dockerTools,
  makeBinaryWrapper,
  writeTextDir,
  python3,
  ffmpeg-headless,
  copypartyFlake ? null,
}:
let
  # the -config scripts are what pulls bash into python's closure
  python = python3.override {
    self = python;
    stripConfig = true;
    stripIdlelib = true;
    stripTests = true;
    stripTkinter = true;
  };

  copyparty =
    (python.pkgs.callPackage ../copyparty {
      stable = false;
      inherit copypartyFlake;
      ffmpeg = ffmpeg-headless;
      withHashedPasswords = true; # argon2 hashes in accounts, if ah-alg is set
      withThumbnails = true;
      withMediaProcessing = true; # ffmpeg: video/audio thumbnails, media tags (e2ts)
      withZeroMQ = false;
      withFTP = false;
    }).overridePythonAttrs
      (old: {
        # fusepy is only for the partyfuse client; ffmpeg is needed on PATH, not as a python dep
        dependencies = builtins.filter (
          d: !(lib.elem (lib.getName d) [ "fusepy" "ffmpeg-headless" ])
        ) old.dependencies;
        # binary wrapper instead of a bash script; PATH without util-linux
        nativeBuildInputs = (old.nativeBuildInputs or [ ]) ++ [ makeBinaryWrapper ];
        makeWrapperArgs = [
          "--prefix"
          "PATH"
          ":"
          (lib.makeBinPath [ ffmpeg-headless ])
        ];
      });

  initcfg = writeTextDir "z/initcfg" ''
    [global]
      chdir: /w
      no-crt

    % /cfg
  '';
in
dockerTools.buildLayeredImage {
  name = "copyparty";
  tag = "latest";
  contents = [ initcfg ];
  extraCommands = ''
    mkdir -m 0777 w cfg state
    mkdir -m 1777 tmp
  '';
  config = {
    Entrypoint = [
      (lib.getExe copyparty)
      "-c"
      "/z/initcfg"
    ];
    WorkingDir = "/state";
    Env = [ "XDG_CONFIG_HOME=/cfg" ];
    ExposedPorts."3923/tcp" = { };
    Labels."org.opencontainers.image.source" = "https://github.com/nilsherzig/copyparty";
  };
  passthru = { inherit copyparty; };
}
