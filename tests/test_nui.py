#!/usr/bin/env python3
# coding: utf-8
from __future__ import division, print_function, unicode_literals

import os
import shutil
import tempfile
import unittest

from copyparty.authsrv import AuthSrv
from copyparty.httpcli import HttpCli
from tests import util as tu
from tests.util import J2_ENV, Cfg


def hdr(query, uname, extra=""):
    h = "GET /%s HTTP/1.1\r\nPW: %s\r\nConnection: close\r\n%s\r\n"
    return (h % (query, uname, extra)).encode("utf-8")


def tpl(name):
    zs = os.path.join(os.path.dirname(__file__), "..", "copyparty", "web", name)
    with open(zs, "rb") as f:
        return J2_ENV.from_string(f.read().decode("utf-8"))


class TestNui(unittest.TestCase):
    def setUp(self):
        self.td = tu.get_ramdisk()
        td = os.path.join(self.td, "vfs")
        os.makedirs(os.path.join(td, "sub"))
        with open(os.path.join(td, "sub", "a.txt"), "wb") as f:
            f.write(b"a")
        os.chdir(td)

        vcfg = [".::r,u1", "sub:sub:r,u1"]
        self.args = Cfg(v=vcfg, a=["u1:u1"])
        self.asrv = AuthSrv(self.args, self.log)
        self.conn = tu.VHttpConn(self.args, self.asrv, self.log, b"")
        self.conn.hsrv.j2["browser"] = tpl("browser.html")
        self.conn.hsrv.j2["nui"] = tpl("nui.html")

    def tearDown(self):
        self.conn.shutdown()
        os.chdir(tempfile.gettempdir())
        shutil.rmtree(self.td)

    def get(self, url, uname, extra=""):
        conn = self.conn.setbuf(hdr(url, uname, extra))
        HttpCli(conn).run()
        h, b = conn.s._reply.decode("utf-8").split("\r\n\r\n", 1)
        return int(h.split(" ")[1]), b

    def test_default_is_nui(self):
        rc, b = self.get("sub/", "u1")
        self.assertEqual(rc, 200)
        self.assertIn('id="app"', b)
        self.assertIn("a.txt", b)  # initial listing is embedded

    def test_classic_cookie(self):
        rc, b = self.get("sub/", "u1", "Cookie: cpui=c\r\n")
        self.assertEqual(rc, 200)
        self.assertNotIn('id="app"', b)
        self.assertIn('id="gonui"', b)

        # ?nui overrides the cookie
        rc, b = self.get("sub/?nui", "u1", "Cookie: cpui=c\r\n")
        self.assertIn('id="app"', b)

    def test_basic_browser(self):
        rc, b = self.get("sub/?b", "u1")
        self.assertNotIn('id="app"', b)

    def test_ls_unchanged(self):
        rc, b = self.get("sub/?ls", "u1")
        self.assertEqual(rc, 200)
        self.assertTrue(b.startswith("{"))
        self.assertIn('"a.txt"', b)

    def test_gate(self):
        # no read access: login page from nui, without any listing
        rc, b = self.get("", "x")
        self.assertEqual(rc, 200)
        self.assertIn('id="app"', b)
        self.assertIn('"ls0": null', b)
        self.assertNotIn("a.txt", b)

        rc, b = self.get("sub/", "x", "Sec-Fetch-Site: none\r\n")
        self.assertEqual(rc, 403)
        self.assertIn('id="app"', b)
        self.assertNotIn("a.txt", b)

        # api calls and downloads keep the upstream reply
        rc, b = self.get("sub/", "x")  # webdav clients still get a 401
        self.assertEqual(rc, 401)
        rc, b = self.get("?tar", "x")
        self.assertNotIn('id="app"', b)
        rc, b = self.get("sub/?ls", "x")
        self.assertNotIn('id="app"', b)

    def log(self, src, msg, c=0):
        pass
