window.quizData = window.quizData || {};

window.quizData.rhcsa = [
  {
    "q": "RHCSA 第1問：Linuxで現在のディレクトリを表示するコマンドは？",
    "c": [
      "pwd",
      "ls",
      "cd",
      "cat"
    ],
    "a": "pwd",
    "e": "pwdはカレントディレクトリを表示します。"
  },
  {
    "q": "RHCSA 第2問：ファイル一覧を表示する基本コマンドは？",
    "c": [
      "ls",
      "pwd",
      "mkdir",
      "whoami"
    ],
    "a": "ls",
    "e": "lsはディレクトリ内のファイルを表示します。"
  },
  {
    "q": "RHCSA 第3問：ディレクトリを作成するコマンドは？",
    "c": [
      "mkdir",
      "rmdir",
      "touch",
      "mv"
    ],
    "a": "mkdir",
    "e": "mkdirはディレクトリ作成に使います。"
  },
  {
    "q": "RHCSA 第4問：空ファイルを作成する代表的なコマンドは？",
    "c": [
      "touch",
      "rm",
      "grep",
      "less"
    ],
    "a": "touch",
    "e": "touchは空ファイル作成やタイムスタンプ更新に使います。"
  },
  {
    "q": "RHCSA 第5問：ファイルを削除するコマンドは？",
    "c": [
      "rm",
      "cp",
      "mv",
      "cat"
    ],
    "a": "rm",
    "e": "rmはファイル削除に使います。"
  },
  {
    "q": "RHCSA 第6問：ディレクトリを再帰的に削除するrmのオプションは？",
    "c": [
      "-r",
      "-l",
      "-a",
      "-p"
    ],
    "a": "-r",
    "e": "-rは再帰的に処理します。"
  },
  {
    "q": "RHCSA 第7問：ファイル内容を表示するコマンドは？",
    "c": [
      "cat",
      "cd",
      "chmod",
      "useradd"
    ],
    "a": "cat",
    "e": "catはファイル内容の表示に使います。"
  },
  {
    "q": "RHCSA 第8問：ページ単位でファイルを読むコマンドは？",
    "c": [
      "less",
      "touch",
      "id",
      "su"
    ],
    "a": "less",
    "e": "lessは長いファイル閲覧に便利です。"
  },
  {
    "q": "RHCSA 第9問：文字列検索に使うコマンドは？",
    "c": [
      "grep",
      "findmnt",
      "hostnamectl",
      "timedatectl"
    ],
    "a": "grep",
    "e": "grepはテキスト検索に使います。"
  },
  {
    "q": "RHCSA 第10問：ファイルやディレクトリを検索するコマンドは？",
    "c": [
      "find",
      "free",
      "df",
      "ip"
    ],
    "a": "find",
    "e": "findは条件に合うファイルを検索します。"
  },
  {
    "q": "RHCSA 第11問：ファイルの所有者を変更するコマンドは？",
    "c": [
      "chown",
      "chmod",
      "chgrp",
      "passwd"
    ],
    "a": "chown",
    "e": "chownは所有者変更に使います。"
  },
  {
    "q": "RHCSA 第12問：ファイルの権限を変更するコマンドは？",
    "c": [
      "chmod",
      "chown",
      "umask",
      "id"
    ],
    "a": "chmod",
    "e": "chmodはパーミッション変更に使います。"
  },
  {
    "q": "RHCSA 第13問：グループを変更するコマンドは？",
    "c": [
      "chgrp",
      "groupadd",
      "groups",
      "newgrp"
    ],
    "a": "chgrp",
    "e": "chgrpはファイルの所有グループ変更に使います。"
  },
  {
    "q": "RHCSA 第14問：ユーザーを作成するコマンドは？",
    "c": [
      "useradd",
      "usermod",
      "passwd",
      "groupadd"
    ],
    "a": "useradd",
    "e": "useraddはユーザー作成に使います。"
  },
  {
    "q": "RHCSA 第15問：ユーザー情報を変更するコマンドは？",
    "c": [
      "usermod",
      "userdel",
      "id",
      "su"
    ],
    "a": "usermod",
    "e": "usermodは既存ユーザー変更に使います。"
  },
  {
    "q": "RHCSA 第16問：ユーザーを削除するコマンドは？",
    "c": [
      "userdel",
      "groupdel",
      "passwd",
      "who"
    ],
    "a": "userdel",
    "e": "userdelはユーザー削除に使います。"
  },
  {
    "q": "RHCSA 第17問：パスワードを設定・変更するコマンドは？",
    "c": [
      "passwd",
      "shadow",
      "su",
      "sudo"
    ],
    "a": "passwd",
    "e": "passwdはパスワード変更に使います。"
  },
  {
    "q": "RHCSA 第18問：ユーザーIDや所属グループを確認するコマンドは？",
    "c": [
      "id",
      "whoami",
      "groups",
      "last"
    ],
    "a": "id",
    "e": "idはUID/GIDを確認できます。"
  },
  {
    "q": "RHCSA 第19問：現在のユーザー名を表示するコマンドは？",
    "c": [
      "whoami",
      "id",
      "who",
      "w"
    ],
    "a": "whoami",
    "e": "whoamiは現在のユーザー名を表示します。"
  },
  {
    "q": "RHCSA 第20問：root権限でコマンドを実行する代表的な仕組みは？",
    "c": [
      "sudo",
      "su -c only",
      "chmod",
      "setfacl"
    ],
    "a": "sudo",
    "e": "sudoは許可されたユーザーに管理権限を付与します。"
  },
  {
    "q": "RHCSA 第21問：systemdでサービス状態を確認するコマンドは？",
    "c": [
      "systemctl status",
      "service list",
      "chkconfig",
      "journalctl -f only"
    ],
    "a": "systemctl status",
    "e": "systemctl statusでサービス状態を確認できます。"
  },
  {
    "q": "RHCSA 第22問：サービスを起動するsystemctlサブコマンドは？",
    "c": [
      "start",
      "enable",
      "reload",
      "mask"
    ],
    "a": "start",
    "e": "startは現在サービスを起動します。"
  },
  {
    "q": "RHCSA 第23問：サービスを自動起動にするsystemctlサブコマンドは？",
    "c": [
      "enable",
      "start",
      "restart",
      "status"
    ],
    "a": "enable",
    "e": "enableは起動時にサービスを開始する設定です。"
  },
  {
    "q": "RHCSA 第24問：サービスを停止するsystemctlサブコマンドは？",
    "c": [
      "stop",
      "disable",
      "mask",
      "daemon-reload"
    ],
    "a": "stop",
    "e": "stopは稼働中サービスを停止します。"
  },
  {
    "q": "RHCSA 第25問：サービスを再起動するsystemctlサブコマンドは？",
    "c": [
      "restart",
      "reload",
      "enable",
      "isolate"
    ],
    "a": "restart",
    "e": "restartは停止と起動を行います。"
  },
  {
    "q": "RHCSA 第26問：systemdログを確認するコマンドは？",
    "c": [
      "journalctl",
      "dmesg",
      "logger",
      "lastlog"
    ],
    "a": "journalctl",
    "e": "journalctlはsystemdジャーナルを表示します。"
  },
  {
    "q": "RHCSA 第27問：カーネルメッセージを確認するコマンドは？",
    "c": [
      "dmesg",
      "journalctl",
      "logger",
      "top"
    ],
    "a": "dmesg",
    "e": "dmesgはカーネルリングバッファを表示します。"
  },
  {
    "q": "RHCSA 第28問：IPアドレスを確認する代表的なコマンドは？",
    "c": [
      "ip addr",
      "ifconfig only",
      "route",
      "nmcli con add"
    ],
    "a": "ip addr",
    "e": "ip addrでインターフェースのアドレスを確認できます。"
  },
  {
    "q": "RHCSA 第29問：ルーティングテーブルを確認するコマンドは？",
    "c": [
      "ip route",
      "ip addr",
      "ss -tulpn",
      "nmcli dev wifi"
    ],
    "a": "ip route",
    "e": "ip routeで経路情報を確認します。"
  },
  {
    "q": "RHCSA 第30問：NetworkManagerを操作するCLIは？",
    "c": [
      "nmcli",
      "nmtui only",
      "ifup",
      "netstat"
    ],
    "a": "nmcli",
    "e": "nmcliはNetworkManager操作に使います。"
  },
  {
    "q": "RHCSA 第31問：待ち受けポートを確認する代表的なコマンドは？",
    "c": [
      "ss -tulpn",
      "chmod 755",
      "df -h",
      "lsblk"
    ],
    "a": "ss -tulpn",
    "e": "ssはソケット情報を表示します。"
  },
  {
    "q": "RHCSA 第32問：DNS名前解決の設定ファイルとして使われるものは？",
    "c": [
      "/etc/resolv.conf",
      "/etc/passwd",
      "/etc/fstab",
      "/etc/hosts.allow"
    ],
    "a": "/etc/resolv.conf",
    "e": "resolv.confにはDNSリゾルバ設定が入ります。"
  },
  {
    "q": "RHCSA 第33問：ホスト名を設定・確認するコマンドは？",
    "c": [
      "hostnamectl",
      "localectl",
      "timedatectl",
      "loginctl"
    ],
    "a": "hostnamectl",
    "e": "hostnamectlはホスト名管理に使います。"
  },
  {
    "q": "RHCSA 第34問：時刻やタイムゾーンを確認するコマンドは？",
    "c": [
      "timedatectl",
      "hostnamectl",
      "localectl",
      "datectl"
    ],
    "a": "timedatectl",
    "e": "timedatectlは時刻設定確認に使います。"
  },
  {
    "q": "RHCSA 第35問：ロケールを確認・設定するコマンドは？",
    "c": [
      "localectl",
      "hostnamectl",
      "timedatectl",
      "systemctl"
    ],
    "a": "localectl",
    "e": "localectlはロケールやキーマップ管理に使います。"
  },
  {
    "q": "RHCSA 第36問：マウント済みファイルシステム容量を確認するコマンドは？",
    "c": [
      "df -h",
      "du -sh",
      "lsblk",
      "blkid"
    ],
    "a": "df -h",
    "e": "dfはファイルシステム使用量を表示します。"
  },
  {
    "q": "RHCSA 第37問：ディレクトリ容量を確認するコマンドは？",
    "c": [
      "du -sh",
      "df -h",
      "free -m",
      "uptime"
    ],
    "a": "du -sh",
    "e": "duはファイルやディレクトリの使用量を表示します。"
  },
  {
    "q": "RHCSA 第38問：ブロックデバイス一覧を確認するコマンドは？",
    "c": [
      "lsblk",
      "blkid",
      "lsscsi",
      "fdisk -l only"
    ],
    "a": "lsblk",
    "e": "lsblkはブロックデバイス構成を確認できます。"
  },
  {
    "q": "RHCSA 第39問：UUIDなどを確認するコマンドは？",
    "c": [
      "blkid",
      "lsblk",
      "mount",
      "parted"
    ],
    "a": "blkid",
    "e": "blkidはUUIDやファイルシステム種別を表示します。"
  },
  {
    "q": "RHCSA 第40問：起動時マウント設定を書くファイルは？",
    "c": [
      "/etc/fstab",
      "/etc/passwd",
      "/etc/exports",
      "/etc/issue"
    ],
    "a": "/etc/fstab",
    "e": "fstabは永続マウント設定に使います。"
  },
  {
    "q": "RHCSA 第41問：XFSファイルシステムを作成するコマンドは？",
    "c": [
      "mkfs.xfs",
      "xfs_growfs",
      "fsck.xfs",
      "mount.xfs"
    ],
    "a": "mkfs.xfs",
    "e": "mkfs.xfsでXFSを作成します。"
  },
  {
    "q": "RHCSA 第42問：ext4ファイルシステムを作成するコマンドは？",
    "c": [
      "mkfs.ext4",
      "resize2fs",
      "e2label",
      "tune2fs"
    ],
    "a": "mkfs.ext4",
    "e": "mkfs.ext4でext4を作成します。"
  },
  {
    "q": "RHCSA 第43問：XFSをオンライン拡張するコマンドは？",
    "c": [
      "xfs_growfs",
      "resize2fs",
      "mkfs.xfs",
      "fsck.xfs"
    ],
    "a": "xfs_growfs",
    "e": "XFS拡張にはxfs_growfsを使います。"
  },
  {
    "q": "RHCSA 第44問：LVMの物理ボリュームを作成するコマンドは？",
    "c": [
      "pvcreate",
      "vgcreate",
      "lvcreate",
      "mkfs"
    ],
    "a": "pvcreate",
    "e": "pvcreateはPV作成に使います。"
  },
  {
    "q": "RHCSA 第45問：LVMのボリュームグループを作成するコマンドは？",
    "c": [
      "vgcreate",
      "pvcreate",
      "lvcreate",
      "vgextend"
    ],
    "a": "vgcreate",
    "e": "vgcreateはVG作成に使います。"
  },
  {
    "q": "RHCSA 第46問：LVMの論理ボリュームを作成するコマンドは？",
    "c": [
      "lvcreate",
      "pvcreate",
      "vgcreate",
      "lvextend"
    ],
    "a": "lvcreate",
    "e": "lvcreateはLV作成に使います。"
  },
  {
    "q": "RHCSA 第47問：論理ボリュームを拡張するコマンドは？",
    "c": [
      "lvextend",
      "lvreduce",
      "lvremove",
      "lvrename"
    ],
    "a": "lvextend",
    "e": "lvextendはLV拡張に使います。"
  },
  {
    "q": "RHCSA 第48問：swap領域を作成するコマンドは？",
    "c": [
      "mkswap",
      "swapon",
      "swapoff",
      "mkfs.swap"
    ],
    "a": "mkswap",
    "e": "mkswapでswap署名を作成します。"
  },
  {
    "q": "RHCSA 第49問：swapを有効化するコマンドは？",
    "c": [
      "swapon",
      "swapoff",
      "mkswap",
      "free"
    ],
    "a": "swapon",
    "e": "swaponでswapを有効化します。"
  },
  {
    "q": "RHCSA 第50問：メモリ使用量を確認するコマンドは？",
    "c": [
      "free -h",
      "df -h",
      "du -sh",
      "lsmem -d"
    ],
    "a": "free -h",
    "e": "freeはメモリ使用状況を表示します。"
  },
  {
    "q": "RHCSA 第51問：Linuxで現在のディレクトリを表示するコマンドは？",
    "c": [
      "pwd",
      "ls",
      "cd",
      "cat"
    ],
    "a": "pwd",
    "e": "pwdはカレントディレクトリを表示します。"
  },
  {
    "q": "RHCSA 第52問：ファイル一覧を表示する基本コマンドは？",
    "c": [
      "ls",
      "pwd",
      "mkdir",
      "whoami"
    ],
    "a": "ls",
    "e": "lsはディレクトリ内のファイルを表示します。"
  },
  {
    "q": "RHCSA 第53問：ディレクトリを作成するコマンドは？",
    "c": [
      "mkdir",
      "rmdir",
      "touch",
      "mv"
    ],
    "a": "mkdir",
    "e": "mkdirはディレクトリ作成に使います。"
  },
  {
    "q": "RHCSA 第54問：空ファイルを作成する代表的なコマンドは？",
    "c": [
      "touch",
      "rm",
      "grep",
      "less"
    ],
    "a": "touch",
    "e": "touchは空ファイル作成やタイムスタンプ更新に使います。"
  },
  {
    "q": "RHCSA 第55問：ファイルを削除するコマンドは？",
    "c": [
      "rm",
      "cp",
      "mv",
      "cat"
    ],
    "a": "rm",
    "e": "rmはファイル削除に使います。"
  },
  {
    "q": "RHCSA 第56問：ディレクトリを再帰的に削除するrmのオプションは？",
    "c": [
      "-r",
      "-l",
      "-a",
      "-p"
    ],
    "a": "-r",
    "e": "-rは再帰的に処理します。"
  },
  {
    "q": "RHCSA 第57問：ファイル内容を表示するコマンドは？",
    "c": [
      "cat",
      "cd",
      "chmod",
      "useradd"
    ],
    "a": "cat",
    "e": "catはファイル内容の表示に使います。"
  },
  {
    "q": "RHCSA 第58問：ページ単位でファイルを読むコマンドは？",
    "c": [
      "less",
      "touch",
      "id",
      "su"
    ],
    "a": "less",
    "e": "lessは長いファイル閲覧に便利です。"
  },
  {
    "q": "RHCSA 第59問：文字列検索に使うコマンドは？",
    "c": [
      "grep",
      "findmnt",
      "hostnamectl",
      "timedatectl"
    ],
    "a": "grep",
    "e": "grepはテキスト検索に使います。"
  },
  {
    "q": "RHCSA 第60問：ファイルやディレクトリを検索するコマンドは？",
    "c": [
      "find",
      "free",
      "df",
      "ip"
    ],
    "a": "find",
    "e": "findは条件に合うファイルを検索します。"
  },
  {
    "q": "RHCSA 第61問：ファイルの所有者を変更するコマンドは？",
    "c": [
      "chown",
      "chmod",
      "chgrp",
      "passwd"
    ],
    "a": "chown",
    "e": "chownは所有者変更に使います。"
  },
  {
    "q": "RHCSA 第62問：ファイルの権限を変更するコマンドは？",
    "c": [
      "chmod",
      "chown",
      "umask",
      "id"
    ],
    "a": "chmod",
    "e": "chmodはパーミッション変更に使います。"
  },
  {
    "q": "RHCSA 第63問：グループを変更するコマンドは？",
    "c": [
      "chgrp",
      "groupadd",
      "groups",
      "newgrp"
    ],
    "a": "chgrp",
    "e": "chgrpはファイルの所有グループ変更に使います。"
  },
  {
    "q": "RHCSA 第64問：ユーザーを作成するコマンドは？",
    "c": [
      "useradd",
      "usermod",
      "passwd",
      "groupadd"
    ],
    "a": "useradd",
    "e": "useraddはユーザー作成に使います。"
  },
  {
    "q": "RHCSA 第65問：ユーザー情報を変更するコマンドは？",
    "c": [
      "usermod",
      "userdel",
      "id",
      "su"
    ],
    "a": "usermod",
    "e": "usermodは既存ユーザー変更に使います。"
  },
  {
    "q": "RHCSA 第66問：ユーザーを削除するコマンドは？",
    "c": [
      "userdel",
      "groupdel",
      "passwd",
      "who"
    ],
    "a": "userdel",
    "e": "userdelはユーザー削除に使います。"
  },
  {
    "q": "RHCSA 第67問：パスワードを設定・変更するコマンドは？",
    "c": [
      "passwd",
      "shadow",
      "su",
      "sudo"
    ],
    "a": "passwd",
    "e": "passwdはパスワード変更に使います。"
  },
  {
    "q": "RHCSA 第68問：ユーザーIDや所属グループを確認するコマンドは？",
    "c": [
      "id",
      "whoami",
      "groups",
      "last"
    ],
    "a": "id",
    "e": "idはUID/GIDを確認できます。"
  },
  {
    "q": "RHCSA 第69問：現在のユーザー名を表示するコマンドは？",
    "c": [
      "whoami",
      "id",
      "who",
      "w"
    ],
    "a": "whoami",
    "e": "whoamiは現在のユーザー名を表示します。"
  },
  {
    "q": "RHCSA 第70問：root権限でコマンドを実行する代表的な仕組みは？",
    "c": [
      "sudo",
      "su -c only",
      "chmod",
      "setfacl"
    ],
    "a": "sudo",
    "e": "sudoは許可されたユーザーに管理権限を付与します。"
  },
  {
    "q": "RHCSA 第71問：systemdでサービス状態を確認するコマンドは？",
    "c": [
      "systemctl status",
      "service list",
      "chkconfig",
      "journalctl -f only"
    ],
    "a": "systemctl status",
    "e": "systemctl statusでサービス状態を確認できます。"
  },
  {
    "q": "RHCSA 第72問：サービスを起動するsystemctlサブコマンドは？",
    "c": [
      "start",
      "enable",
      "reload",
      "mask"
    ],
    "a": "start",
    "e": "startは現在サービスを起動します。"
  },
  {
    "q": "RHCSA 第73問：サービスを自動起動にするsystemctlサブコマンドは？",
    "c": [
      "enable",
      "start",
      "restart",
      "status"
    ],
    "a": "enable",
    "e": "enableは起動時にサービスを開始する設定です。"
  },
  {
    "q": "RHCSA 第74問：サービスを停止するsystemctlサブコマンドは？",
    "c": [
      "stop",
      "disable",
      "mask",
      "daemon-reload"
    ],
    "a": "stop",
    "e": "stopは稼働中サービスを停止します。"
  },
  {
    "q": "RHCSA 第75問：サービスを再起動するsystemctlサブコマンドは？",
    "c": [
      "restart",
      "reload",
      "enable",
      "isolate"
    ],
    "a": "restart",
    "e": "restartは停止と起動を行います。"
  },
  {
    "q": "RHCSA 第76問：systemdログを確認するコマンドは？",
    "c": [
      "journalctl",
      "dmesg",
      "logger",
      "lastlog"
    ],
    "a": "journalctl",
    "e": "journalctlはsystemdジャーナルを表示します。"
  },
  {
    "q": "RHCSA 第77問：カーネルメッセージを確認するコマンドは？",
    "c": [
      "dmesg",
      "journalctl",
      "logger",
      "top"
    ],
    "a": "dmesg",
    "e": "dmesgはカーネルリングバッファを表示します。"
  },
  {
    "q": "RHCSA 第78問：IPアドレスを確認する代表的なコマンドは？",
    "c": [
      "ip addr",
      "ifconfig only",
      "route",
      "nmcli con add"
    ],
    "a": "ip addr",
    "e": "ip addrでインターフェースのアドレスを確認できます。"
  },
  {
    "q": "RHCSA 第79問：ルーティングテーブルを確認するコマンドは？",
    "c": [
      "ip route",
      "ip addr",
      "ss -tulpn",
      "nmcli dev wifi"
    ],
    "a": "ip route",
    "e": "ip routeで経路情報を確認します。"
  },
  {
    "q": "RHCSA 第80問：NetworkManagerを操作するCLIは？",
    "c": [
      "nmcli",
      "nmtui only",
      "ifup",
      "netstat"
    ],
    "a": "nmcli",
    "e": "nmcliはNetworkManager操作に使います。"
  },
  {
    "q": "RHCSA 第81問：待ち受けポートを確認する代表的なコマンドは？",
    "c": [
      "ss -tulpn",
      "chmod 755",
      "df -h",
      "lsblk"
    ],
    "a": "ss -tulpn",
    "e": "ssはソケット情報を表示します。"
  },
  {
    "q": "RHCSA 第82問：DNS名前解決の設定ファイルとして使われるものは？",
    "c": [
      "/etc/resolv.conf",
      "/etc/passwd",
      "/etc/fstab",
      "/etc/hosts.allow"
    ],
    "a": "/etc/resolv.conf",
    "e": "resolv.confにはDNSリゾルバ設定が入ります。"
  },
  {
    "q": "RHCSA 第83問：ホスト名を設定・確認するコマンドは？",
    "c": [
      "hostnamectl",
      "localectl",
      "timedatectl",
      "loginctl"
    ],
    "a": "hostnamectl",
    "e": "hostnamectlはホスト名管理に使います。"
  },
  {
    "q": "RHCSA 第84問：時刻やタイムゾーンを確認するコマンドは？",
    "c": [
      "timedatectl",
      "hostnamectl",
      "localectl",
      "datectl"
    ],
    "a": "timedatectl",
    "e": "timedatectlは時刻設定確認に使います。"
  },
  {
    "q": "RHCSA 第85問：ロケールを確認・設定するコマンドは？",
    "c": [
      "localectl",
      "hostnamectl",
      "timedatectl",
      "systemctl"
    ],
    "a": "localectl",
    "e": "localectlはロケールやキーマップ管理に使います。"
  },
  {
    "q": "RHCSA 第86問：マウント済みファイルシステム容量を確認するコマンドは？",
    "c": [
      "df -h",
      "du -sh",
      "lsblk",
      "blkid"
    ],
    "a": "df -h",
    "e": "dfはファイルシステム使用量を表示します。"
  },
  {
    "q": "RHCSA 第87問：ディレクトリ容量を確認するコマンドは？",
    "c": [
      "du -sh",
      "df -h",
      "free -m",
      "uptime"
    ],
    "a": "du -sh",
    "e": "duはファイルやディレクトリの使用量を表示します。"
  },
  {
    "q": "RHCSA 第88問：ブロックデバイス一覧を確認するコマンドは？",
    "c": [
      "lsblk",
      "blkid",
      "lsscsi",
      "fdisk -l only"
    ],
    "a": "lsblk",
    "e": "lsblkはブロックデバイス構成を確認できます。"
  },
  {
    "q": "RHCSA 第89問：UUIDなどを確認するコマンドは？",
    "c": [
      "blkid",
      "lsblk",
      "mount",
      "parted"
    ],
    "a": "blkid",
    "e": "blkidはUUIDやファイルシステム種別を表示します。"
  },
  {
    "q": "RHCSA 第90問：起動時マウント設定を書くファイルは？",
    "c": [
      "/etc/fstab",
      "/etc/passwd",
      "/etc/exports",
      "/etc/issue"
    ],
    "a": "/etc/fstab",
    "e": "fstabは永続マウント設定に使います。"
  },
  {
    "q": "RHCSA 第91問：XFSファイルシステムを作成するコマンドは？",
    "c": [
      "mkfs.xfs",
      "xfs_growfs",
      "fsck.xfs",
      "mount.xfs"
    ],
    "a": "mkfs.xfs",
    "e": "mkfs.xfsでXFSを作成します。"
  },
  {
    "q": "RHCSA 第92問：ext4ファイルシステムを作成するコマンドは？",
    "c": [
      "mkfs.ext4",
      "resize2fs",
      "e2label",
      "tune2fs"
    ],
    "a": "mkfs.ext4",
    "e": "mkfs.ext4でext4を作成します。"
  },
  {
    "q": "RHCSA 第93問：XFSをオンライン拡張するコマンドは？",
    "c": [
      "xfs_growfs",
      "resize2fs",
      "mkfs.xfs",
      "fsck.xfs"
    ],
    "a": "xfs_growfs",
    "e": "XFS拡張にはxfs_growfsを使います。"
  },
  {
    "q": "RHCSA 第94問：LVMの物理ボリュームを作成するコマンドは？",
    "c": [
      "pvcreate",
      "vgcreate",
      "lvcreate",
      "mkfs"
    ],
    "a": "pvcreate",
    "e": "pvcreateはPV作成に使います。"
  },
  {
    "q": "RHCSA 第95問：LVMのボリュームグループを作成するコマンドは？",
    "c": [
      "vgcreate",
      "pvcreate",
      "lvcreate",
      "vgextend"
    ],
    "a": "vgcreate",
    "e": "vgcreateはVG作成に使います。"
  },
  {
    "q": "RHCSA 第96問：LVMの論理ボリュームを作成するコマンドは？",
    "c": [
      "lvcreate",
      "pvcreate",
      "vgcreate",
      "lvextend"
    ],
    "a": "lvcreate",
    "e": "lvcreateはLV作成に使います。"
  },
  {
    "q": "RHCSA 第97問：論理ボリュームを拡張するコマンドは？",
    "c": [
      "lvextend",
      "lvreduce",
      "lvremove",
      "lvrename"
    ],
    "a": "lvextend",
    "e": "lvextendはLV拡張に使います。"
  },
  {
    "q": "RHCSA 第98問：swap領域を作成するコマンドは？",
    "c": [
      "mkswap",
      "swapon",
      "swapoff",
      "mkfs.swap"
    ],
    "a": "mkswap",
    "e": "mkswapでswap署名を作成します。"
  },
  {
    "q": "RHCSA 第99問：swapを有効化するコマンドは？",
    "c": [
      "swapon",
      "swapoff",
      "mkswap",
      "free"
    ],
    "a": "swapon",
    "e": "swaponでswapを有効化します。"
  },
  {
    "q": "RHCSA 第100問：メモリ使用量を確認するコマンドは？",
    "c": [
      "free -h",
      "df -h",
      "du -sh",
      "lsmem -d"
    ],
    "a": "free -h",
    "e": "freeはメモリ使用状況を表示します。"
  },
  {
    "q": "RHCSA 第101問：Linuxで現在のディレクトリを表示するコマンドは？",
    "c": [
      "pwd",
      "ls",
      "cd",
      "cat"
    ],
    "a": "pwd",
    "e": "pwdはカレントディレクトリを表示します。"
  },
  {
    "q": "RHCSA 第102問：ファイル一覧を表示する基本コマンドは？",
    "c": [
      "ls",
      "pwd",
      "mkdir",
      "whoami"
    ],
    "a": "ls",
    "e": "lsはディレクトリ内のファイルを表示します。"
  },
  {
    "q": "RHCSA 第103問：ディレクトリを作成するコマンドは？",
    "c": [
      "mkdir",
      "rmdir",
      "touch",
      "mv"
    ],
    "a": "mkdir",
    "e": "mkdirはディレクトリ作成に使います。"
  },
  {
    "q": "RHCSA 第104問：空ファイルを作成する代表的なコマンドは？",
    "c": [
      "touch",
      "rm",
      "grep",
      "less"
    ],
    "a": "touch",
    "e": "touchは空ファイル作成やタイムスタンプ更新に使います。"
  },
  {
    "q": "RHCSA 第105問：ファイルを削除するコマンドは？",
    "c": [
      "rm",
      "cp",
      "mv",
      "cat"
    ],
    "a": "rm",
    "e": "rmはファイル削除に使います。"
  },
  {
    "q": "RHCSA 第106問：ディレクトリを再帰的に削除するrmのオプションは？",
    "c": [
      "-r",
      "-l",
      "-a",
      "-p"
    ],
    "a": "-r",
    "e": "-rは再帰的に処理します。"
  },
  {
    "q": "RHCSA 第107問：ファイル内容を表示するコマンドは？",
    "c": [
      "cat",
      "cd",
      "chmod",
      "useradd"
    ],
    "a": "cat",
    "e": "catはファイル内容の表示に使います。"
  },
  {
    "q": "RHCSA 第108問：ページ単位でファイルを読むコマンドは？",
    "c": [
      "less",
      "touch",
      "id",
      "su"
    ],
    "a": "less",
    "e": "lessは長いファイル閲覧に便利です。"
  },
  {
    "q": "RHCSA 第109問：文字列検索に使うコマンドは？",
    "c": [
      "grep",
      "findmnt",
      "hostnamectl",
      "timedatectl"
    ],
    "a": "grep",
    "e": "grepはテキスト検索に使います。"
  },
  {
    "q": "RHCSA 第110問：ファイルやディレクトリを検索するコマンドは？",
    "c": [
      "find",
      "free",
      "df",
      "ip"
    ],
    "a": "find",
    "e": "findは条件に合うファイルを検索します。"
  },
  {
    "q": "RHCSA 第111問：ファイルの所有者を変更するコマンドは？",
    "c": [
      "chown",
      "chmod",
      "chgrp",
      "passwd"
    ],
    "a": "chown",
    "e": "chownは所有者変更に使います。"
  },
  {
    "q": "RHCSA 第112問：ファイルの権限を変更するコマンドは？",
    "c": [
      "chmod",
      "chown",
      "umask",
      "id"
    ],
    "a": "chmod",
    "e": "chmodはパーミッション変更に使います。"
  },
  {
    "q": "RHCSA 第113問：グループを変更するコマンドは？",
    "c": [
      "chgrp",
      "groupadd",
      "groups",
      "newgrp"
    ],
    "a": "chgrp",
    "e": "chgrpはファイルの所有グループ変更に使います。"
  },
  {
    "q": "RHCSA 第114問：ユーザーを作成するコマンドは？",
    "c": [
      "useradd",
      "usermod",
      "passwd",
      "groupadd"
    ],
    "a": "useradd",
    "e": "useraddはユーザー作成に使います。"
  },
  {
    "q": "RHCSA 第115問：ユーザー情報を変更するコマンドは？",
    "c": [
      "usermod",
      "userdel",
      "id",
      "su"
    ],
    "a": "usermod",
    "e": "usermodは既存ユーザー変更に使います。"
  },
  {
    "q": "RHCSA 第116問：ユーザーを削除するコマンドは？",
    "c": [
      "userdel",
      "groupdel",
      "passwd",
      "who"
    ],
    "a": "userdel",
    "e": "userdelはユーザー削除に使います。"
  },
  {
    "q": "RHCSA 第117問：パスワードを設定・変更するコマンドは？",
    "c": [
      "passwd",
      "shadow",
      "su",
      "sudo"
    ],
    "a": "passwd",
    "e": "passwdはパスワード変更に使います。"
  },
  {
    "q": "RHCSA 第118問：ユーザーIDや所属グループを確認するコマンドは？",
    "c": [
      "id",
      "whoami",
      "groups",
      "last"
    ],
    "a": "id",
    "e": "idはUID/GIDを確認できます。"
  },
  {
    "q": "RHCSA 第119問：現在のユーザー名を表示するコマンドは？",
    "c": [
      "whoami",
      "id",
      "who",
      "w"
    ],
    "a": "whoami",
    "e": "whoamiは現在のユーザー名を表示します。"
  },
  {
    "q": "RHCSA 第120問：root権限でコマンドを実行する代表的な仕組みは？",
    "c": [
      "sudo",
      "su -c only",
      "chmod",
      "setfacl"
    ],
    "a": "sudo",
    "e": "sudoは許可されたユーザーに管理権限を付与します。"
  },
  {
    "q": "RHCSA 第121問：systemdでサービス状態を確認するコマンドは？",
    "c": [
      "systemctl status",
      "service list",
      "chkconfig",
      "journalctl -f only"
    ],
    "a": "systemctl status",
    "e": "systemctl statusでサービス状態を確認できます。"
  },
  {
    "q": "RHCSA 第122問：サービスを起動するsystemctlサブコマンドは？",
    "c": [
      "start",
      "enable",
      "reload",
      "mask"
    ],
    "a": "start",
    "e": "startは現在サービスを起動します。"
  },
  {
    "q": "RHCSA 第123問：サービスを自動起動にするsystemctlサブコマンドは？",
    "c": [
      "enable",
      "start",
      "restart",
      "status"
    ],
    "a": "enable",
    "e": "enableは起動時にサービスを開始する設定です。"
  },
  {
    "q": "RHCSA 第124問：サービスを停止するsystemctlサブコマンドは？",
    "c": [
      "stop",
      "disable",
      "mask",
      "daemon-reload"
    ],
    "a": "stop",
    "e": "stopは稼働中サービスを停止します。"
  },
  {
    "q": "RHCSA 第125問：サービスを再起動するsystemctlサブコマンドは？",
    "c": [
      "restart",
      "reload",
      "enable",
      "isolate"
    ],
    "a": "restart",
    "e": "restartは停止と起動を行います。"
  },
  {
    "q": "RHCSA 第126問：systemdログを確認するコマンドは？",
    "c": [
      "journalctl",
      "dmesg",
      "logger",
      "lastlog"
    ],
    "a": "journalctl",
    "e": "journalctlはsystemdジャーナルを表示します。"
  },
  {
    "q": "RHCSA 第127問：カーネルメッセージを確認するコマンドは？",
    "c": [
      "dmesg",
      "journalctl",
      "logger",
      "top"
    ],
    "a": "dmesg",
    "e": "dmesgはカーネルリングバッファを表示します。"
  },
  {
    "q": "RHCSA 第128問：IPアドレスを確認する代表的なコマンドは？",
    "c": [
      "ip addr",
      "ifconfig only",
      "route",
      "nmcli con add"
    ],
    "a": "ip addr",
    "e": "ip addrでインターフェースのアドレスを確認できます。"
  },
  {
    "q": "RHCSA 第129問：ルーティングテーブルを確認するコマンドは？",
    "c": [
      "ip route",
      "ip addr",
      "ss -tulpn",
      "nmcli dev wifi"
    ],
    "a": "ip route",
    "e": "ip routeで経路情報を確認します。"
  },
  {
    "q": "RHCSA 第130問：NetworkManagerを操作するCLIは？",
    "c": [
      "nmcli",
      "nmtui only",
      "ifup",
      "netstat"
    ],
    "a": "nmcli",
    "e": "nmcliはNetworkManager操作に使います。"
  },
  {
    "q": "RHCSA 第131問：待ち受けポートを確認する代表的なコマンドは？",
    "c": [
      "ss -tulpn",
      "chmod 755",
      "df -h",
      "lsblk"
    ],
    "a": "ss -tulpn",
    "e": "ssはソケット情報を表示します。"
  },
  {
    "q": "RHCSA 第132問：DNS名前解決の設定ファイルとして使われるものは？",
    "c": [
      "/etc/resolv.conf",
      "/etc/passwd",
      "/etc/fstab",
      "/etc/hosts.allow"
    ],
    "a": "/etc/resolv.conf",
    "e": "resolv.confにはDNSリゾルバ設定が入ります。"
  },
  {
    "q": "RHCSA 第133問：ホスト名を設定・確認するコマンドは？",
    "c": [
      "hostnamectl",
      "localectl",
      "timedatectl",
      "loginctl"
    ],
    "a": "hostnamectl",
    "e": "hostnamectlはホスト名管理に使います。"
  },
  {
    "q": "RHCSA 第134問：時刻やタイムゾーンを確認するコマンドは？",
    "c": [
      "timedatectl",
      "hostnamectl",
      "localectl",
      "datectl"
    ],
    "a": "timedatectl",
    "e": "timedatectlは時刻設定確認に使います。"
  },
  {
    "q": "RHCSA 第135問：ロケールを確認・設定するコマンドは？",
    "c": [
      "localectl",
      "hostnamectl",
      "timedatectl",
      "systemctl"
    ],
    "a": "localectl",
    "e": "localectlはロケールやキーマップ管理に使います。"
  },
  {
    "q": "RHCSA 第136問：マウント済みファイルシステム容量を確認するコマンドは？",
    "c": [
      "df -h",
      "du -sh",
      "lsblk",
      "blkid"
    ],
    "a": "df -h",
    "e": "dfはファイルシステム使用量を表示します。"
  },
  {
    "q": "RHCSA 第137問：ディレクトリ容量を確認するコマンドは？",
    "c": [
      "du -sh",
      "df -h",
      "free -m",
      "uptime"
    ],
    "a": "du -sh",
    "e": "duはファイルやディレクトリの使用量を表示します。"
  },
  {
    "q": "RHCSA 第138問：ブロックデバイス一覧を確認するコマンドは？",
    "c": [
      "lsblk",
      "blkid",
      "lsscsi",
      "fdisk -l only"
    ],
    "a": "lsblk",
    "e": "lsblkはブロックデバイス構成を確認できます。"
  },
  {
    "q": "RHCSA 第139問：UUIDなどを確認するコマンドは？",
    "c": [
      "blkid",
      "lsblk",
      "mount",
      "parted"
    ],
    "a": "blkid",
    "e": "blkidはUUIDやファイルシステム種別を表示します。"
  },
  {
    "q": "RHCSA 第140問：起動時マウント設定を書くファイルは？",
    "c": [
      "/etc/fstab",
      "/etc/passwd",
      "/etc/exports",
      "/etc/issue"
    ],
    "a": "/etc/fstab",
    "e": "fstabは永続マウント設定に使います。"
  },
  {
    "q": "RHCSA 第141問：XFSファイルシステムを作成するコマンドは？",
    "c": [
      "mkfs.xfs",
      "xfs_growfs",
      "fsck.xfs",
      "mount.xfs"
    ],
    "a": "mkfs.xfs",
    "e": "mkfs.xfsでXFSを作成します。"
  },
  {
    "q": "RHCSA 第142問：ext4ファイルシステムを作成するコマンドは？",
    "c": [
      "mkfs.ext4",
      "resize2fs",
      "e2label",
      "tune2fs"
    ],
    "a": "mkfs.ext4",
    "e": "mkfs.ext4でext4を作成します。"
  },
  {
    "q": "RHCSA 第143問：XFSをオンライン拡張するコマンドは？",
    "c": [
      "xfs_growfs",
      "resize2fs",
      "mkfs.xfs",
      "fsck.xfs"
    ],
    "a": "xfs_growfs",
    "e": "XFS拡張にはxfs_growfsを使います。"
  },
  {
    "q": "RHCSA 第144問：LVMの物理ボリュームを作成するコマンドは？",
    "c": [
      "pvcreate",
      "vgcreate",
      "lvcreate",
      "mkfs"
    ],
    "a": "pvcreate",
    "e": "pvcreateはPV作成に使います。"
  },
  {
    "q": "RHCSA 第145問：LVMのボリュームグループを作成するコマンドは？",
    "c": [
      "vgcreate",
      "pvcreate",
      "lvcreate",
      "vgextend"
    ],
    "a": "vgcreate",
    "e": "vgcreateはVG作成に使います。"
  },
  {
    "q": "RHCSA 第146問：LVMの論理ボリュームを作成するコマンドは？",
    "c": [
      "lvcreate",
      "pvcreate",
      "vgcreate",
      "lvextend"
    ],
    "a": "lvcreate",
    "e": "lvcreateはLV作成に使います。"
  },
  {
    "q": "RHCSA 第147問：論理ボリュームを拡張するコマンドは？",
    "c": [
      "lvextend",
      "lvreduce",
      "lvremove",
      "lvrename"
    ],
    "a": "lvextend",
    "e": "lvextendはLV拡張に使います。"
  },
  {
    "q": "RHCSA 第148問：swap領域を作成するコマンドは？",
    "c": [
      "mkswap",
      "swapon",
      "swapoff",
      "mkfs.swap"
    ],
    "a": "mkswap",
    "e": "mkswapでswap署名を作成します。"
  },
  {
    "q": "RHCSA 第149問：swapを有効化するコマンドは？",
    "c": [
      "swapon",
      "swapoff",
      "mkswap",
      "free"
    ],
    "a": "swapon",
    "e": "swaponでswapを有効化します。"
  },
  {
    "q": "RHCSA 第150問：メモリ使用量を確認するコマンドは？",
    "c": [
      "free -h",
      "df -h",
      "du -sh",
      "lsmem -d"
    ],
    "a": "free -h",
    "e": "freeはメモリ使用状況を表示します。"
  }
];
