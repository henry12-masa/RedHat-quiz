window.quizData = window.quizData || {};

window.quizData.rhce = [
  {
    "q": "RHCE 第1問：Ansibleの管理対象ホスト一覧を定義するものは？",
    "c": [
      "インベントリ",
      "Playbook",
      "Role",
      "Handler"
    ],
    "a": "インベントリ",
    "e": "インベントリに管理対象ホストを定義します。"
  },
  {
    "q": "RHCE 第2問：Ansibleの処理手順をYAMLで記述するものは？",
    "c": [
      "Playbook",
      "Inventory",
      "Vault",
      "Fact"
    ],
    "a": "Playbook",
    "e": "Playbookは自動化手順を記述します。"
  },
  {
    "q": "RHCE 第3問：Ansibleで単発コマンドを実行する形式は？",
    "c": [
      "ad-hocコマンド",
      "role依存関係",
      "handler通知",
      "template展開"
    ],
    "a": "ad-hocコマンド",
    "e": "ad-hocコマンドは単発処理に使います。"
  },
  {
    "q": "RHCE 第4問：Ansibleの標準的な設定ファイル名は？",
    "c": [
      "ansible.cfg",
      "inventory.yml",
      "site.conf",
      "playbook.ini"
    ],
    "a": "ansible.cfg",
    "e": "ansible.cfgでAnsibleの動作を設定します。"
  },
  {
    "q": "RHCE 第5問：Playbookで処理対象を指定するキーは？",
    "c": [
      "hosts",
      "tasks",
      "vars",
      "roles"
    ],
    "a": "hosts",
    "e": "hostsで対象ホストやグループを指定します。"
  },
  {
    "q": "RHCE 第6問：Playbookで実行処理を並べるキーは？",
    "c": [
      "tasks",
      "hosts",
      "become",
      "gather_facts"
    ],
    "a": "tasks",
    "e": "tasksに実行するタスクを記述します。"
  },
  {
    "q": "RHCE 第7問：管理者権限で実行するためのキーは？",
    "c": [
      "become",
      "remote_user",
      "serial",
      "forks"
    ],
    "a": "become",
    "e": "become: trueで権限昇格します。"
  },
  {
    "q": "RHCE 第8問：変数を定義するキーは？",
    "c": [
      "vars",
      "tasks",
      "notify",
      "handlers"
    ],
    "a": "vars",
    "e": "varsでPlaybook内変数を定義できます。"
  },
  {
    "q": "RHCE 第9問：Ansibleで条件分岐に使うキーは？",
    "c": [
      "when",
      "loop",
      "notify",
      "tags"
    ],
    "a": "when",
    "e": "whenで条件付き実行を行います。"
  },
  {
    "q": "RHCE 第10問：繰り返し処理に使うキーは？",
    "c": [
      "loop",
      "when",
      "notify",
      "block"
    ],
    "a": "loop",
    "e": "loopで複数項目を繰り返します。"
  },
  {
    "q": "RHCE 第11問：タスク変更時にHandlerを呼ぶキーは？",
    "c": [
      "notify",
      "listen",
      "when",
      "register"
    ],
    "a": "notify",
    "e": "notifyでHandlerへ通知します。"
  },
  {
    "q": "RHCE 第12問：Handlerを定義するキーは？",
    "c": [
      "handlers",
      "tasks",
      "roles",
      "vars_files"
    ],
    "a": "handlers",
    "e": "handlersに通知先処理を定義します。"
  },
  {
    "q": "RHCE 第13問：コマンド結果を変数に保存するキーは？",
    "c": [
      "register",
      "set_fact",
      "vars",
      "lookup"
    ],
    "a": "register",
    "e": "registerで実行結果を変数化します。"
  },
  {
    "q": "RHCE 第14問：テンプレート展開に使う代表的なモジュールは？",
    "c": [
      "template",
      "copy",
      "file",
      "lineinfile"
    ],
    "a": "template",
    "e": "templateモジュールはJinja2テンプレートを展開します。"
  },
  {
    "q": "RHCE 第15問：ファイルコピーに使うモジュールは？",
    "c": [
      "copy",
      "template",
      "fetch",
      "synchronize"
    ],
    "a": "copy",
    "e": "copyは制御ノードから対象へファイルをコピーします。"
  },
  {
    "q": "RHCE 第16問：ファイルやディレクトリ属性を管理するモジュールは？",
    "c": [
      "file",
      "copy",
      "stat",
      "find"
    ],
    "a": "file",
    "e": "fileモジュールは所有者・権限・状態を管理します。"
  },
  {
    "q": "RHCE 第17問：サービス管理に使うモジュールは？",
    "c": [
      "service",
      "user",
      "package",
      "firewalld"
    ],
    "a": "service",
    "e": "serviceモジュールでサービス状態を管理できます。"
  },
  {
    "q": "RHCE 第18問：パッケージ管理に使う汎用モジュールは？",
    "c": [
      "package",
      "copy",
      "command",
      "shell"
    ],
    "a": "package",
    "e": "packageモジュールはOSに応じたパッケージ管理を行います。"
  },
  {
    "q": "RHCE 第19問：RHEL系でDNF/YUMパッケージ管理に使うモジュールは？",
    "c": [
      "dnf",
      "apt",
      "zypper",
      "pacman"
    ],
    "a": "dnf",
    "e": "RHEL系ではdnfモジュールを使います。"
  },
  {
    "q": "RHCE 第20問：ユーザー管理に使うモジュールは？",
    "c": [
      "user",
      "group",
      "passwd",
      "authorized_key only"
    ],
    "a": "user",
    "e": "userモジュールでユーザーを管理します。"
  },
  {
    "q": "RHCE 第21問：グループ管理に使うモジュールは？",
    "c": [
      "group",
      "user",
      "file",
      "acl"
    ],
    "a": "group",
    "e": "groupモジュールでグループを管理します。"
  },
  {
    "q": "RHCE 第22問：SSH公開鍵配置に使うモジュールは？",
    "c": [
      "authorized_key",
      "copy",
      "lineinfile",
      "known_hosts"
    ],
    "a": "authorized_key",
    "e": "authorized_keyでユーザーの公開鍵を管理します。"
  },
  {
    "q": "RHCE 第23問：firewalld設定に使うモジュールは？",
    "c": [
      "firewalld",
      "iptables",
      "service",
      "seboolean"
    ],
    "a": "firewalld",
    "e": "firewalldモジュールでゾーンやサービスを管理します。"
  },
  {
    "q": "RHCE 第24問：SELinux boolean管理に使うモジュールは？",
    "c": [
      "seboolean",
      "sefcontext",
      "selinux",
      "restorecon"
    ],
    "a": "seboolean",
    "e": "sebooleanでSELinux booleanを管理します。"
  },
  {
    "q": "RHCE 第25問：SELinuxコンテキスト設定に使うモジュールは？",
    "c": [
      "sefcontext",
      "seboolean",
      "file",
      "restorecon"
    ],
    "a": "sefcontext",
    "e": "sefcontextで永続的なファイルコンテキストを管理します。"
  },
  {
    "q": "RHCE 第26問：Playbook内でRoleを指定するキーは？",
    "c": [
      "roles",
      "tasks",
      "handlers",
      "collections"
    ],
    "a": "roles",
    "e": "rolesで適用するRoleを指定できます。"
  },
  {
    "q": "RHCE 第27問：Roleのタスクを置く標準ディレクトリは？",
    "c": [
      "tasks",
      "handlers",
      "defaults",
      "templates"
    ],
    "a": "tasks",
    "e": "Roleのtasks/main.ymlにタスクを置きます。"
  },
  {
    "q": "RHCE 第28問：Roleのデフォルト変数を置くディレクトリは？",
    "c": [
      "defaults",
      "vars",
      "tasks",
      "meta"
    ],
    "a": "defaults",
    "e": "defaults/main.ymlに上書き可能な変数を置きます。"
  },
  {
    "q": "RHCE 第29問：Roleの固定的な変数を置くディレクトリは？",
    "c": [
      "vars",
      "defaults",
      "files",
      "templates"
    ],
    "a": "vars",
    "e": "vars/main.ymlは優先度が高い変数です。"
  },
  {
    "q": "RHCE 第30問：RoleのHandlerを置くディレクトリは？",
    "c": [
      "handlers",
      "tasks",
      "meta",
      "files"
    ],
    "a": "handlers",
    "e": "handlers/main.ymlにHandlerを置きます。"
  },
  {
    "q": "RHCE 第31問：Ansible GalaxyでRoleを作成するコマンドは？",
    "c": [
      "ansible-galaxy init",
      "ansible-playbook init",
      "ansible-vault init",
      "ansible-role create"
    ],
    "a": "ansible-galaxy init",
    "e": "ansible-galaxy initでRole雛形を作成できます。"
  },
  {
    "q": "RHCE 第32問：暗号化ファイルを扱う機能は？",
    "c": [
      "Ansible Vault",
      "Ansible Facts",
      "Ansible Galaxy",
      "Ansible Navigator"
    ],
    "a": "Ansible Vault",
    "e": "Vaultは秘密情報の暗号化に使います。"
  },
  {
    "q": "RHCE 第33問：Vaultファイルを作成するコマンドは？",
    "c": [
      "ansible-vault create",
      "ansible-vault run",
      "ansible-playbook vault",
      "ansible-galaxy vault"
    ],
    "a": "ansible-vault create",
    "e": "createで暗号化ファイルを新規作成します。"
  },
  {
    "q": "RHCE 第34問：Vaultファイルを編集するコマンドは？",
    "c": [
      "ansible-vault edit",
      "ansible-vault decrypt",
      "ansible-vault view",
      "ansible-vault rekey"
    ],
    "a": "ansible-vault edit",
    "e": "editで暗号化ファイルを編集できます。"
  },
  {
    "q": "RHCE 第35問：Playbook実行コマンドは？",
    "c": [
      "ansible-playbook",
      "ansible-runner only",
      "ansible-galaxy",
      "ansible-vault"
    ],
    "a": "ansible-playbook",
    "e": "ansible-playbookでPlaybookを実行します。"
  },
  {
    "q": "RHCE 第36問：構文チェックのオプションは？",
    "c": [
      "--syntax-check",
      "--dry-run",
      "--list-facts",
      "--check-syntax"
    ],
    "a": "--syntax-check",
    "e": "--syntax-checkで構文を検査します。"
  },
  {
    "q": "RHCE 第37問：変更せずに試行するオプションは？",
    "c": [
      "--check",
      "--diff-only",
      "--test",
      "--noop"
    ],
    "a": "--check",
    "e": "--checkはチェックモードです。"
  },
  {
    "q": "RHCE 第38問：変更差分を表示するオプションは？",
    "c": [
      "--diff",
      "--check-only",
      "--changes",
      "--show"
    ],
    "a": "--diff",
    "e": "--diffで変更差分を表示します。"
  },
  {
    "q": "RHCE 第39問：実行対象ホストを絞るオプションは？",
    "c": [
      "--limit",
      "--hosts",
      "--target",
      "--group"
    ],
    "a": "--limit",
    "e": "--limitで対象を絞れます。"
  },
  {
    "q": "RHCE 第40問：タグ指定実行に使うオプションは？",
    "c": [
      "--tags",
      "--labels",
      "--only",
      "--tasks"
    ],
    "a": "--tags",
    "e": "--tagsで指定タグのみ実行します。"
  },
  {
    "q": "RHCE 第41問：収集したシステム情報は何と呼ばれる？",
    "c": [
      "Facts",
      "Vars",
      "Handlers",
      "Templates"
    ],
    "a": "Facts",
    "e": "Factsは管理対象のシステム情報です。"
  },
  {
    "q": "RHCE 第42問：Facts収集を無効にするキーは？",
    "c": [
      "gather_facts: false",
      "facts: none",
      "disable_facts: true",
      "setup: false"
    ],
    "a": "gather_facts: false",
    "e": "gather_factsでFacts収集を制御します。"
  },
  {
    "q": "RHCE 第43問：Facts収集に使うモジュールは？",
    "c": [
      "setup",
      "stat",
      "debug",
      "command"
    ],
    "a": "setup",
    "e": "setupモジュールはFactsを収集します。"
  },
  {
    "q": "RHCE 第44問：変数の値を表示するモジュールは？",
    "c": [
      "debug",
      "assert",
      "fail",
      "set_fact"
    ],
    "a": "debug",
    "e": "debugで変数やメッセージを表示できます。"
  },
  {
    "q": "RHCE 第45問：独自の変数を実行中に設定するモジュールは？",
    "c": [
      "set_fact",
      "vars",
      "register",
      "debug"
    ],
    "a": "set_fact",
    "e": "set_factで動的に変数を設定できます。"
  },
  {
    "q": "RHCE 第46問：条件を満たさない場合に失敗させるモジュールは？",
    "c": [
      "assert",
      "debug",
      "fail only",
      "meta"
    ],
    "a": "assert",
    "e": "assertは条件検証に使います。"
  },
  {
    "q": "RHCE 第47問：タスクを意図的に失敗させるモジュールは？",
    "c": [
      "fail",
      "assert",
      "debug",
      "meta"
    ],
    "a": "fail",
    "e": "failで明示的に失敗できます。"
  },
  {
    "q": "RHCE 第48問：外部変数ファイルを読み込むキーは？",
    "c": [
      "vars_files",
      "include_vars",
      "vars_prompt",
      "extra_vars"
    ],
    "a": "vars_files",
    "e": "vars_filesで変数ファイルを読み込めます。"
  },
  {
    "q": "RHCE 第49問：YAMLでリストを表す代表的な記号は？",
    "c": [
      "-",
      "{}",
      "=",
      ";"
    ],
    "a": "-",
    "e": "YAMLのリスト項目はハイフンで表します。"
  },
  {
    "q": "RHCE 第50問：Jinja2変数参照の形式は？",
    "c": [
      "{{ variable }}",
      "${variable}",
      "%variable%",
      "<%= variable %>"
    ],
    "a": "{{ variable }}",
    "e": "AnsibleテンプレートではJinja2構文を使います。"
  },
  {
    "q": "RHCE 第51問：Ansibleの管理対象ホスト一覧を定義するものは？",
    "c": [
      "インベントリ",
      "Playbook",
      "Role",
      "Handler"
    ],
    "a": "インベントリ",
    "e": "インベントリに管理対象ホストを定義します。"
  },
  {
    "q": "RHCE 第52問：Ansibleの処理手順をYAMLで記述するものは？",
    "c": [
      "Playbook",
      "Inventory",
      "Vault",
      "Fact"
    ],
    "a": "Playbook",
    "e": "Playbookは自動化手順を記述します。"
  },
  {
    "q": "RHCE 第53問：Ansibleで単発コマンドを実行する形式は？",
    "c": [
      "ad-hocコマンド",
      "role依存関係",
      "handler通知",
      "template展開"
    ],
    "a": "ad-hocコマンド",
    "e": "ad-hocコマンドは単発処理に使います。"
  },
  {
    "q": "RHCE 第54問：Ansibleの標準的な設定ファイル名は？",
    "c": [
      "ansible.cfg",
      "inventory.yml",
      "site.conf",
      "playbook.ini"
    ],
    "a": "ansible.cfg",
    "e": "ansible.cfgでAnsibleの動作を設定します。"
  },
  {
    "q": "RHCE 第55問：Playbookで処理対象を指定するキーは？",
    "c": [
      "hosts",
      "tasks",
      "vars",
      "roles"
    ],
    "a": "hosts",
    "e": "hostsで対象ホストやグループを指定します。"
  },
  {
    "q": "RHCE 第56問：Playbookで実行処理を並べるキーは？",
    "c": [
      "tasks",
      "hosts",
      "become",
      "gather_facts"
    ],
    "a": "tasks",
    "e": "tasksに実行するタスクを記述します。"
  },
  {
    "q": "RHCE 第57問：管理者権限で実行するためのキーは？",
    "c": [
      "become",
      "remote_user",
      "serial",
      "forks"
    ],
    "a": "become",
    "e": "become: trueで権限昇格します。"
  },
  {
    "q": "RHCE 第58問：変数を定義するキーは？",
    "c": [
      "vars",
      "tasks",
      "notify",
      "handlers"
    ],
    "a": "vars",
    "e": "varsでPlaybook内変数を定義できます。"
  },
  {
    "q": "RHCE 第59問：Ansibleで条件分岐に使うキーは？",
    "c": [
      "when",
      "loop",
      "notify",
      "tags"
    ],
    "a": "when",
    "e": "whenで条件付き実行を行います。"
  },
  {
    "q": "RHCE 第60問：繰り返し処理に使うキーは？",
    "c": [
      "loop",
      "when",
      "notify",
      "block"
    ],
    "a": "loop",
    "e": "loopで複数項目を繰り返します。"
  },
  {
    "q": "RHCE 第61問：タスク変更時にHandlerを呼ぶキーは？",
    "c": [
      "notify",
      "listen",
      "when",
      "register"
    ],
    "a": "notify",
    "e": "notifyでHandlerへ通知します。"
  },
  {
    "q": "RHCE 第62問：Handlerを定義するキーは？",
    "c": [
      "handlers",
      "tasks",
      "roles",
      "vars_files"
    ],
    "a": "handlers",
    "e": "handlersに通知先処理を定義します。"
  },
  {
    "q": "RHCE 第63問：コマンド結果を変数に保存するキーは？",
    "c": [
      "register",
      "set_fact",
      "vars",
      "lookup"
    ],
    "a": "register",
    "e": "registerで実行結果を変数化します。"
  },
  {
    "q": "RHCE 第64問：テンプレート展開に使う代表的なモジュールは？",
    "c": [
      "template",
      "copy",
      "file",
      "lineinfile"
    ],
    "a": "template",
    "e": "templateモジュールはJinja2テンプレートを展開します。"
  },
  {
    "q": "RHCE 第65問：ファイルコピーに使うモジュールは？",
    "c": [
      "copy",
      "template",
      "fetch",
      "synchronize"
    ],
    "a": "copy",
    "e": "copyは制御ノードから対象へファイルをコピーします。"
  },
  {
    "q": "RHCE 第66問：ファイルやディレクトリ属性を管理するモジュールは？",
    "c": [
      "file",
      "copy",
      "stat",
      "find"
    ],
    "a": "file",
    "e": "fileモジュールは所有者・権限・状態を管理します。"
  },
  {
    "q": "RHCE 第67問：サービス管理に使うモジュールは？",
    "c": [
      "service",
      "user",
      "package",
      "firewalld"
    ],
    "a": "service",
    "e": "serviceモジュールでサービス状態を管理できます。"
  },
  {
    "q": "RHCE 第68問：パッケージ管理に使う汎用モジュールは？",
    "c": [
      "package",
      "copy",
      "command",
      "shell"
    ],
    "a": "package",
    "e": "packageモジュールはOSに応じたパッケージ管理を行います。"
  },
  {
    "q": "RHCE 第69問：RHEL系でDNF/YUMパッケージ管理に使うモジュールは？",
    "c": [
      "dnf",
      "apt",
      "zypper",
      "pacman"
    ],
    "a": "dnf",
    "e": "RHEL系ではdnfモジュールを使います。"
  },
  {
    "q": "RHCE 第70問：ユーザー管理に使うモジュールは？",
    "c": [
      "user",
      "group",
      "passwd",
      "authorized_key only"
    ],
    "a": "user",
    "e": "userモジュールでユーザーを管理します。"
  },
  {
    "q": "RHCE 第71問：グループ管理に使うモジュールは？",
    "c": [
      "group",
      "user",
      "file",
      "acl"
    ],
    "a": "group",
    "e": "groupモジュールでグループを管理します。"
  },
  {
    "q": "RHCE 第72問：SSH公開鍵配置に使うモジュールは？",
    "c": [
      "authorized_key",
      "copy",
      "lineinfile",
      "known_hosts"
    ],
    "a": "authorized_key",
    "e": "authorized_keyでユーザーの公開鍵を管理します。"
  },
  {
    "q": "RHCE 第73問：firewalld設定に使うモジュールは？",
    "c": [
      "firewalld",
      "iptables",
      "service",
      "seboolean"
    ],
    "a": "firewalld",
    "e": "firewalldモジュールでゾーンやサービスを管理します。"
  },
  {
    "q": "RHCE 第74問：SELinux boolean管理に使うモジュールは？",
    "c": [
      "seboolean",
      "sefcontext",
      "selinux",
      "restorecon"
    ],
    "a": "seboolean",
    "e": "sebooleanでSELinux booleanを管理します。"
  },
  {
    "q": "RHCE 第75問：SELinuxコンテキスト設定に使うモジュールは？",
    "c": [
      "sefcontext",
      "seboolean",
      "file",
      "restorecon"
    ],
    "a": "sefcontext",
    "e": "sefcontextで永続的なファイルコンテキストを管理します。"
  },
  {
    "q": "RHCE 第76問：Playbook内でRoleを指定するキーは？",
    "c": [
      "roles",
      "tasks",
      "handlers",
      "collections"
    ],
    "a": "roles",
    "e": "rolesで適用するRoleを指定できます。"
  },
  {
    "q": "RHCE 第77問：Roleのタスクを置く標準ディレクトリは？",
    "c": [
      "tasks",
      "handlers",
      "defaults",
      "templates"
    ],
    "a": "tasks",
    "e": "Roleのtasks/main.ymlにタスクを置きます。"
  },
  {
    "q": "RHCE 第78問：Roleのデフォルト変数を置くディレクトリは？",
    "c": [
      "defaults",
      "vars",
      "tasks",
      "meta"
    ],
    "a": "defaults",
    "e": "defaults/main.ymlに上書き可能な変数を置きます。"
  },
  {
    "q": "RHCE 第79問：Roleの固定的な変数を置くディレクトリは？",
    "c": [
      "vars",
      "defaults",
      "files",
      "templates"
    ],
    "a": "vars",
    "e": "vars/main.ymlは優先度が高い変数です。"
  },
  {
    "q": "RHCE 第80問：RoleのHandlerを置くディレクトリは？",
    "c": [
      "handlers",
      "tasks",
      "meta",
      "files"
    ],
    "a": "handlers",
    "e": "handlers/main.ymlにHandlerを置きます。"
  },
  {
    "q": "RHCE 第81問：Ansible GalaxyでRoleを作成するコマンドは？",
    "c": [
      "ansible-galaxy init",
      "ansible-playbook init",
      "ansible-vault init",
      "ansible-role create"
    ],
    "a": "ansible-galaxy init",
    "e": "ansible-galaxy initでRole雛形を作成できます。"
  },
  {
    "q": "RHCE 第82問：暗号化ファイルを扱う機能は？",
    "c": [
      "Ansible Vault",
      "Ansible Facts",
      "Ansible Galaxy",
      "Ansible Navigator"
    ],
    "a": "Ansible Vault",
    "e": "Vaultは秘密情報の暗号化に使います。"
  },
  {
    "q": "RHCE 第83問：Vaultファイルを作成するコマンドは？",
    "c": [
      "ansible-vault create",
      "ansible-vault run",
      "ansible-playbook vault",
      "ansible-galaxy vault"
    ],
    "a": "ansible-vault create",
    "e": "createで暗号化ファイルを新規作成します。"
  },
  {
    "q": "RHCE 第84問：Vaultファイルを編集するコマンドは？",
    "c": [
      "ansible-vault edit",
      "ansible-vault decrypt",
      "ansible-vault view",
      "ansible-vault rekey"
    ],
    "a": "ansible-vault edit",
    "e": "editで暗号化ファイルを編集できます。"
  },
  {
    "q": "RHCE 第85問：Playbook実行コマンドは？",
    "c": [
      "ansible-playbook",
      "ansible-runner only",
      "ansible-galaxy",
      "ansible-vault"
    ],
    "a": "ansible-playbook",
    "e": "ansible-playbookでPlaybookを実行します。"
  },
  {
    "q": "RHCE 第86問：構文チェックのオプションは？",
    "c": [
      "--syntax-check",
      "--dry-run",
      "--list-facts",
      "--check-syntax"
    ],
    "a": "--syntax-check",
    "e": "--syntax-checkで構文を検査します。"
  },
  {
    "q": "RHCE 第87問：変更せずに試行するオプションは？",
    "c": [
      "--check",
      "--diff-only",
      "--test",
      "--noop"
    ],
    "a": "--check",
    "e": "--checkはチェックモードです。"
  },
  {
    "q": "RHCE 第88問：変更差分を表示するオプションは？",
    "c": [
      "--diff",
      "--check-only",
      "--changes",
      "--show"
    ],
    "a": "--diff",
    "e": "--diffで変更差分を表示します。"
  },
  {
    "q": "RHCE 第89問：実行対象ホストを絞るオプションは？",
    "c": [
      "--limit",
      "--hosts",
      "--target",
      "--group"
    ],
    "a": "--limit",
    "e": "--limitで対象を絞れます。"
  },
  {
    "q": "RHCE 第90問：タグ指定実行に使うオプションは？",
    "c": [
      "--tags",
      "--labels",
      "--only",
      "--tasks"
    ],
    "a": "--tags",
    "e": "--tagsで指定タグのみ実行します。"
  },
  {
    "q": "RHCE 第91問：収集したシステム情報は何と呼ばれる？",
    "c": [
      "Facts",
      "Vars",
      "Handlers",
      "Templates"
    ],
    "a": "Facts",
    "e": "Factsは管理対象のシステム情報です。"
  },
  {
    "q": "RHCE 第92問：Facts収集を無効にするキーは？",
    "c": [
      "gather_facts: false",
      "facts: none",
      "disable_facts: true",
      "setup: false"
    ],
    "a": "gather_facts: false",
    "e": "gather_factsでFacts収集を制御します。"
  },
  {
    "q": "RHCE 第93問：Facts収集に使うモジュールは？",
    "c": [
      "setup",
      "stat",
      "debug",
      "command"
    ],
    "a": "setup",
    "e": "setupモジュールはFactsを収集します。"
  },
  {
    "q": "RHCE 第94問：変数の値を表示するモジュールは？",
    "c": [
      "debug",
      "assert",
      "fail",
      "set_fact"
    ],
    "a": "debug",
    "e": "debugで変数やメッセージを表示できます。"
  },
  {
    "q": "RHCE 第95問：独自の変数を実行中に設定するモジュールは？",
    "c": [
      "set_fact",
      "vars",
      "register",
      "debug"
    ],
    "a": "set_fact",
    "e": "set_factで動的に変数を設定できます。"
  },
  {
    "q": "RHCE 第96問：条件を満たさない場合に失敗させるモジュールは？",
    "c": [
      "assert",
      "debug",
      "fail only",
      "meta"
    ],
    "a": "assert",
    "e": "assertは条件検証に使います。"
  },
  {
    "q": "RHCE 第97問：タスクを意図的に失敗させるモジュールは？",
    "c": [
      "fail",
      "assert",
      "debug",
      "meta"
    ],
    "a": "fail",
    "e": "failで明示的に失敗できます。"
  },
  {
    "q": "RHCE 第98問：外部変数ファイルを読み込むキーは？",
    "c": [
      "vars_files",
      "include_vars",
      "vars_prompt",
      "extra_vars"
    ],
    "a": "vars_files",
    "e": "vars_filesで変数ファイルを読み込めます。"
  },
  {
    "q": "RHCE 第99問：YAMLでリストを表す代表的な記号は？",
    "c": [
      "-",
      "{}",
      "=",
      ";"
    ],
    "a": "-",
    "e": "YAMLのリスト項目はハイフンで表します。"
  },
  {
    "q": "RHCE 第100問：Jinja2変数参照の形式は？",
    "c": [
      "{{ variable }}",
      "${variable}",
      "%variable%",
      "<%= variable %>"
    ],
    "a": "{{ variable }}",
    "e": "AnsibleテンプレートではJinja2構文を使います。"
  },
  {
    "q": "RHCE 第101問：Ansibleの管理対象ホスト一覧を定義するものは？",
    "c": [
      "インベントリ",
      "Playbook",
      "Role",
      "Handler"
    ],
    "a": "インベントリ",
    "e": "インベントリに管理対象ホストを定義します。"
  },
  {
    "q": "RHCE 第102問：Ansibleの処理手順をYAMLで記述するものは？",
    "c": [
      "Playbook",
      "Inventory",
      "Vault",
      "Fact"
    ],
    "a": "Playbook",
    "e": "Playbookは自動化手順を記述します。"
  },
  {
    "q": "RHCE 第103問：Ansibleで単発コマンドを実行する形式は？",
    "c": [
      "ad-hocコマンド",
      "role依存関係",
      "handler通知",
      "template展開"
    ],
    "a": "ad-hocコマンド",
    "e": "ad-hocコマンドは単発処理に使います。"
  },
  {
    "q": "RHCE 第104問：Ansibleの標準的な設定ファイル名は？",
    "c": [
      "ansible.cfg",
      "inventory.yml",
      "site.conf",
      "playbook.ini"
    ],
    "a": "ansible.cfg",
    "e": "ansible.cfgでAnsibleの動作を設定します。"
  },
  {
    "q": "RHCE 第105問：Playbookで処理対象を指定するキーは？",
    "c": [
      "hosts",
      "tasks",
      "vars",
      "roles"
    ],
    "a": "hosts",
    "e": "hostsで対象ホストやグループを指定します。"
  },
  {
    "q": "RHCE 第106問：Playbookで実行処理を並べるキーは？",
    "c": [
      "tasks",
      "hosts",
      "become",
      "gather_facts"
    ],
    "a": "tasks",
    "e": "tasksに実行するタスクを記述します。"
  },
  {
    "q": "RHCE 第107問：管理者権限で実行するためのキーは？",
    "c": [
      "become",
      "remote_user",
      "serial",
      "forks"
    ],
    "a": "become",
    "e": "become: trueで権限昇格します。"
  },
  {
    "q": "RHCE 第108問：変数を定義するキーは？",
    "c": [
      "vars",
      "tasks",
      "notify",
      "handlers"
    ],
    "a": "vars",
    "e": "varsでPlaybook内変数を定義できます。"
  },
  {
    "q": "RHCE 第109問：Ansibleで条件分岐に使うキーは？",
    "c": [
      "when",
      "loop",
      "notify",
      "tags"
    ],
    "a": "when",
    "e": "whenで条件付き実行を行います。"
  },
  {
    "q": "RHCE 第110問：繰り返し処理に使うキーは？",
    "c": [
      "loop",
      "when",
      "notify",
      "block"
    ],
    "a": "loop",
    "e": "loopで複数項目を繰り返します。"
  },
  {
    "q": "RHCE 第111問：タスク変更時にHandlerを呼ぶキーは？",
    "c": [
      "notify",
      "listen",
      "when",
      "register"
    ],
    "a": "notify",
    "e": "notifyでHandlerへ通知します。"
  },
  {
    "q": "RHCE 第112問：Handlerを定義するキーは？",
    "c": [
      "handlers",
      "tasks",
      "roles",
      "vars_files"
    ],
    "a": "handlers",
    "e": "handlersに通知先処理を定義します。"
  },
  {
    "q": "RHCE 第113問：コマンド結果を変数に保存するキーは？",
    "c": [
      "register",
      "set_fact",
      "vars",
      "lookup"
    ],
    "a": "register",
    "e": "registerで実行結果を変数化します。"
  },
  {
    "q": "RHCE 第114問：テンプレート展開に使う代表的なモジュールは？",
    "c": [
      "template",
      "copy",
      "file",
      "lineinfile"
    ],
    "a": "template",
    "e": "templateモジュールはJinja2テンプレートを展開します。"
  },
  {
    "q": "RHCE 第115問：ファイルコピーに使うモジュールは？",
    "c": [
      "copy",
      "template",
      "fetch",
      "synchronize"
    ],
    "a": "copy",
    "e": "copyは制御ノードから対象へファイルをコピーします。"
  },
  {
    "q": "RHCE 第116問：ファイルやディレクトリ属性を管理するモジュールは？",
    "c": [
      "file",
      "copy",
      "stat",
      "find"
    ],
    "a": "file",
    "e": "fileモジュールは所有者・権限・状態を管理します。"
  },
  {
    "q": "RHCE 第117問：サービス管理に使うモジュールは？",
    "c": [
      "service",
      "user",
      "package",
      "firewalld"
    ],
    "a": "service",
    "e": "serviceモジュールでサービス状態を管理できます。"
  },
  {
    "q": "RHCE 第118問：パッケージ管理に使う汎用モジュールは？",
    "c": [
      "package",
      "copy",
      "command",
      "shell"
    ],
    "a": "package",
    "e": "packageモジュールはOSに応じたパッケージ管理を行います。"
  },
  {
    "q": "RHCE 第119問：RHEL系でDNF/YUMパッケージ管理に使うモジュールは？",
    "c": [
      "dnf",
      "apt",
      "zypper",
      "pacman"
    ],
    "a": "dnf",
    "e": "RHEL系ではdnfモジュールを使います。"
  },
  {
    "q": "RHCE 第120問：ユーザー管理に使うモジュールは？",
    "c": [
      "user",
      "group",
      "passwd",
      "authorized_key only"
    ],
    "a": "user",
    "e": "userモジュールでユーザーを管理します。"
  },
  {
    "q": "RHCE 第121問：グループ管理に使うモジュールは？",
    "c": [
      "group",
      "user",
      "file",
      "acl"
    ],
    "a": "group",
    "e": "groupモジュールでグループを管理します。"
  },
  {
    "q": "RHCE 第122問：SSH公開鍵配置に使うモジュールは？",
    "c": [
      "authorized_key",
      "copy",
      "lineinfile",
      "known_hosts"
    ],
    "a": "authorized_key",
    "e": "authorized_keyでユーザーの公開鍵を管理します。"
  },
  {
    "q": "RHCE 第123問：firewalld設定に使うモジュールは？",
    "c": [
      "firewalld",
      "iptables",
      "service",
      "seboolean"
    ],
    "a": "firewalld",
    "e": "firewalldモジュールでゾーンやサービスを管理します。"
  },
  {
    "q": "RHCE 第124問：SELinux boolean管理に使うモジュールは？",
    "c": [
      "seboolean",
      "sefcontext",
      "selinux",
      "restorecon"
    ],
    "a": "seboolean",
    "e": "sebooleanでSELinux booleanを管理します。"
  },
  {
    "q": "RHCE 第125問：SELinuxコンテキスト設定に使うモジュールは？",
    "c": [
      "sefcontext",
      "seboolean",
      "file",
      "restorecon"
    ],
    "a": "sefcontext",
    "e": "sefcontextで永続的なファイルコンテキストを管理します。"
  },
  {
    "q": "RHCE 第126問：Playbook内でRoleを指定するキーは？",
    "c": [
      "roles",
      "tasks",
      "handlers",
      "collections"
    ],
    "a": "roles",
    "e": "rolesで適用するRoleを指定できます。"
  },
  {
    "q": "RHCE 第127問：Roleのタスクを置く標準ディレクトリは？",
    "c": [
      "tasks",
      "handlers",
      "defaults",
      "templates"
    ],
    "a": "tasks",
    "e": "Roleのtasks/main.ymlにタスクを置きます。"
  },
  {
    "q": "RHCE 第128問：Roleのデフォルト変数を置くディレクトリは？",
    "c": [
      "defaults",
      "vars",
      "tasks",
      "meta"
    ],
    "a": "defaults",
    "e": "defaults/main.ymlに上書き可能な変数を置きます。"
  },
  {
    "q": "RHCE 第129問：Roleの固定的な変数を置くディレクトリは？",
    "c": [
      "vars",
      "defaults",
      "files",
      "templates"
    ],
    "a": "vars",
    "e": "vars/main.ymlは優先度が高い変数です。"
  },
  {
    "q": "RHCE 第130問：RoleのHandlerを置くディレクトリは？",
    "c": [
      "handlers",
      "tasks",
      "meta",
      "files"
    ],
    "a": "handlers",
    "e": "handlers/main.ymlにHandlerを置きます。"
  },
  {
    "q": "RHCE 第131問：Ansible GalaxyでRoleを作成するコマンドは？",
    "c": [
      "ansible-galaxy init",
      "ansible-playbook init",
      "ansible-vault init",
      "ansible-role create"
    ],
    "a": "ansible-galaxy init",
    "e": "ansible-galaxy initでRole雛形を作成できます。"
  },
  {
    "q": "RHCE 第132問：暗号化ファイルを扱う機能は？",
    "c": [
      "Ansible Vault",
      "Ansible Facts",
      "Ansible Galaxy",
      "Ansible Navigator"
    ],
    "a": "Ansible Vault",
    "e": "Vaultは秘密情報の暗号化に使います。"
  },
  {
    "q": "RHCE 第133問：Vaultファイルを作成するコマンドは？",
    "c": [
      "ansible-vault create",
      "ansible-vault run",
      "ansible-playbook vault",
      "ansible-galaxy vault"
    ],
    "a": "ansible-vault create",
    "e": "createで暗号化ファイルを新規作成します。"
  },
  {
    "q": "RHCE 第134問：Vaultファイルを編集するコマンドは？",
    "c": [
      "ansible-vault edit",
      "ansible-vault decrypt",
      "ansible-vault view",
      "ansible-vault rekey"
    ],
    "a": "ansible-vault edit",
    "e": "editで暗号化ファイルを編集できます。"
  },
  {
    "q": "RHCE 第135問：Playbook実行コマンドは？",
    "c": [
      "ansible-playbook",
      "ansible-runner only",
      "ansible-galaxy",
      "ansible-vault"
    ],
    "a": "ansible-playbook",
    "e": "ansible-playbookでPlaybookを実行します。"
  },
  {
    "q": "RHCE 第136問：構文チェックのオプションは？",
    "c": [
      "--syntax-check",
      "--dry-run",
      "--list-facts",
      "--check-syntax"
    ],
    "a": "--syntax-check",
    "e": "--syntax-checkで構文を検査します。"
  },
  {
    "q": "RHCE 第137問：変更せずに試行するオプションは？",
    "c": [
      "--check",
      "--diff-only",
      "--test",
      "--noop"
    ],
    "a": "--check",
    "e": "--checkはチェックモードです。"
  },
  {
    "q": "RHCE 第138問：変更差分を表示するオプションは？",
    "c": [
      "--diff",
      "--check-only",
      "--changes",
      "--show"
    ],
    "a": "--diff",
    "e": "--diffで変更差分を表示します。"
  },
  {
    "q": "RHCE 第139問：実行対象ホストを絞るオプションは？",
    "c": [
      "--limit",
      "--hosts",
      "--target",
      "--group"
    ],
    "a": "--limit",
    "e": "--limitで対象を絞れます。"
  },
  {
    "q": "RHCE 第140問：タグ指定実行に使うオプションは？",
    "c": [
      "--tags",
      "--labels",
      "--only",
      "--tasks"
    ],
    "a": "--tags",
    "e": "--tagsで指定タグのみ実行します。"
  },
  {
    "q": "RHCE 第141問：収集したシステム情報は何と呼ばれる？",
    "c": [
      "Facts",
      "Vars",
      "Handlers",
      "Templates"
    ],
    "a": "Facts",
    "e": "Factsは管理対象のシステム情報です。"
  },
  {
    "q": "RHCE 第142問：Facts収集を無効にするキーは？",
    "c": [
      "gather_facts: false",
      "facts: none",
      "disable_facts: true",
      "setup: false"
    ],
    "a": "gather_facts: false",
    "e": "gather_factsでFacts収集を制御します。"
  },
  {
    "q": "RHCE 第143問：Facts収集に使うモジュールは？",
    "c": [
      "setup",
      "stat",
      "debug",
      "command"
    ],
    "a": "setup",
    "e": "setupモジュールはFactsを収集します。"
  },
  {
    "q": "RHCE 第144問：変数の値を表示するモジュールは？",
    "c": [
      "debug",
      "assert",
      "fail",
      "set_fact"
    ],
    "a": "debug",
    "e": "debugで変数やメッセージを表示できます。"
  },
  {
    "q": "RHCE 第145問：独自の変数を実行中に設定するモジュールは？",
    "c": [
      "set_fact",
      "vars",
      "register",
      "debug"
    ],
    "a": "set_fact",
    "e": "set_factで動的に変数を設定できます。"
  },
  {
    "q": "RHCE 第146問：条件を満たさない場合に失敗させるモジュールは？",
    "c": [
      "assert",
      "debug",
      "fail only",
      "meta"
    ],
    "a": "assert",
    "e": "assertは条件検証に使います。"
  },
  {
    "q": "RHCE 第147問：タスクを意図的に失敗させるモジュールは？",
    "c": [
      "fail",
      "assert",
      "debug",
      "meta"
    ],
    "a": "fail",
    "e": "failで明示的に失敗できます。"
  },
  {
    "q": "RHCE 第148問：外部変数ファイルを読み込むキーは？",
    "c": [
      "vars_files",
      "include_vars",
      "vars_prompt",
      "extra_vars"
    ],
    "a": "vars_files",
    "e": "vars_filesで変数ファイルを読み込めます。"
  },
  {
    "q": "RHCE 第149問：YAMLでリストを表す代表的な記号は？",
    "c": [
      "-",
      "{}",
      "=",
      ";"
    ],
    "a": "-",
    "e": "YAMLのリスト項目はハイフンで表します。"
  },
  {
    "q": "RHCE 第150問：Jinja2変数参照の形式は？",
    "c": [
      "{{ variable }}",
      "${variable}",
      "%variable%",
      "<%= variable %>"
    ],
    "a": "{{ variable }}",
    "e": "AnsibleテンプレートではJinja2構文を使います。"
  }
];
