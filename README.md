# Lisp 解释器（lispInterpreter）

一个嵌入 **ALB.js** Lisp 内核的 Scratch 改版 CCW 扩展。它让你在 Scratch 积木里直接书写并运行 Lisp 代码：定义函数、管理多线程解释器、注入变量、读取返回值，并把 Lisp 的表达能力带进图形化编程。

[文档点这里](https://lichtom.github.io/lispInterpreter/docs.html)
[仓库点这里](https://www.github.com/lichtom/lispInterpreter)


## 特性

- **完整 Lisp 内核**：数字 / 字符串 / 符号 / 列表 / 向量 / 字典 / 结构体，支持 `let`、`define`、`func`、`cond`、`if`、`while`、`for-i`、`match`、`try`、`defmacro`、`struct` 等特殊形式。
- **100+ 内置函数**：算术、比较、逻辑、数学（含反三角/对数/指数）、类型谓词、列表（排序/切片/去重/展平/求和等）、字符串、高阶函数（`map`/`filter`/`fold`/`apply`）、字典（键值查询/删除/合并）、JSON、错误处理等；内置常量 `pi` `e` `true` `false` `nil`。
- **两种函数定义方式**：
  - 帽子脚本函数：`定义` 帽子下接 Scratch 脚本，调用时异步触发帽子；
  - ALB 代码函数：`注册函数 ... 代码 [CODE]`，函数体即 Lisp 代码，调用时同步执行并返回结果。
- **多线程解释器**：`创建线程` 得到独立解释器实例，互不干扰；可查询运行状态、变量、函数与返回值。
- **可停止的异步执行**：函数帽子由 runtime 正常逐帧推进，`运行` 积木用轮询等待，红停止按钮可随时中断。
- **字符串插值与多行文本**：反引号 `` `hello ${name}` ``、 heredoc `&lt;&lt;EOF ... EOF`。
- **ALB 值构造积木（高级组）**：数字 / 字符串 / 符号 / 列表 / 字典 / 向量 / **函数 lambda** / 结构体 / 空值，补齐全部 Lisp 值类型；返回包装对象，点击有 HTML 预览，嵌入「返回值」/「附带变量」即把真实对象传给 Lisp。
- **可扩展工具积木（工具组）**：`创建列表` / `创建字典` 点 +/− 动态增减参数项，返回普通 JS 数组/对象。
- **解释器方言选择（解释器组）**：`设置解释器为 [Normal/Scheme/Racket/CommonLisp/Clojure]` 下拉菜单（不可放入积木）与 `获取当前解释器ID`；选择同步到 Lisp 变量 `*interpreter*`，新线程自动继承（各方言暂共用 ALB 内核）。
- **输入兼容与控制台输出**：JSON 输入框兼容 SafeObject 等 String 包装类（自动递归解包）；`print` 与报错输出到 Gandi 控制台（logSystem）。

## 快速开始

```lisp
; 注册一个 ALB 代码函数
注册函数 [add] 参数 ["x","y"] 代码 [(+ x y)]

; 直接求值，立刻得到 7
(表达式 [(add 3 4)])

; 定义变量并打印
(运行 [(let x 10) (print (* x x))] 附带变量 {} [等待完成])
```

帽子脚本函数示例：

```
定义 [greet] 参数 [PARAMS] 线程 [THREAD]   ← 帽子
    返回值 [(str "你好, " name)]            ← 帽子下接脚本

运行 [(greet "世界)] 附带变量 {"name":"世界"} [等待完成]
说 (函数 [greet] 的返回值)
```

## 积木一览

| 积木 | 类型 | 说明 |
| --- | --- | --- |
| `定义 [FUNC] 参数 [PARAMS] 线程 [THREAD]` | 帽子 | 定义帽子脚本函数，PARAMS/THREAD 由运行时注入 |
| `注册函数 [FUNC] 参数 [PARAMS] [RETURN]` | 命令 | 注册帽子脚本函数（仅注册，不预跑） |
| `注册函数 [FUNC] 参数 [PARAMS] 代码 [CODE]` | 命令 | 注册 ALB 代码函数（同步执行） |
| `运行 [CODE] 附带变量 [VARS] 线程 [THREAD] [ASYNC]` | 命令 | 运行 Lisp 代码，可等待完成或直接运行 |
| `表达式 [EXPR] 附带变量 [VARS] 线程 [THREAD]` | 报告 | 求值表达式，含函数调用时等待并返回结果 |
| `返回值 [VALUE]` | 命令(终止) | 在帽子脚本中返回值并停止当前脚本 |
| `创建线程` | 报告 | 新建解释器线程，返回 `thread_N` |
| `线程 [THREAD] 正在运行?` | 布尔 | 查询线程运行状态 |
| `函数 [FUNC] 的返回值` | 报告 | 读取函数最近一次调用的返回值 |
| `线程 [THREAD] 的返回值` | 报告 | 读取线程最近一次运行的返回值 |
| `线程 [THREAD] 的所有变量` | 报告 | 返回线程变量 JSON 对象（不含函数） |
| `线程 [THREAD] 的所有函数` | 报告 | 返回线程函数名 JSON 数组 |
| `代码 [CODE] [MODE] 是否出现问题?` | 布尔 | 语法检查 / 实际运行检查 |
| `设置运行时报错 [MODE]` | 命令 | 报错并退出 / 不报错 |
| `设置循环 [TIMES] 次溢出` | 命令 | 设置循环迭代上限 |

高级组（ALB 值构造，均为报告积木，返回包装对象、点击有 HTML 预览）：

| 积木 | 说明 |
| --- | --- |
| `列表 [LIST]` | JSON 数组/对象 → Lisp 列表（兼容 SafeObject） |
| `字典 [MAP]` | JSON 对象 → Lisp 字典 |
| `向量 [VECTOR]` | JSON 数组 → Lisp 向量 |
| `数字 [N]` | 构造 Lisp 数字 |
| `字符串 [S]` | 构造 Lisp 字符串 |
| `符号 [SYM]` | 构造 Lisp 符号 |
| `函数 参数 [PARAMS] 代码 [BODY]` | 构造可调用函数对象（lambda），闭包挂主解释器 |
| `结构体 [TYPE] 字段 [FIELDS]` | 构造结构体实例 |
| `空值` | 构造 nil |

解释器组（方言选择，位于高级组之后）：

| 积木 | 类型 | 说明 |
| --- | --- | --- |
| `设置解释器为 [TYPE]` | 命令 | 菜单 Normal/Scheme/Racket/CommonLisp/Clojure，不可放入积木；同步 Lisp 变量 `*interpreter*` |
| `获取当前解释器ID` | 报告 | 返回当前方言 ID，默认 Normal |

工具组（可扩展参数，点 +/− 增减输入项，返回普通 JS 数据结构）：

| 积木 | 说明 |
| --- | --- |
| `创建列表` | 逐项拼装数组，每项文本/数字，可嵌入其它积木 |
| `创建字典` | 成对拼装 键:值，默认 键N:值 |

## 安装

本扩展为自定义扩展（`extension.js`，扩展 ID `lispInterpreter`）。在 CCW / 支持自定义扩展的 Scratch 改版中，通过「加载自定义扩展」选择本目录的 `extension.js` 即可。

## 目录结构

```
lispInterpreter/
├── extension.js   # 扩展本体（ALB 内核 + Scratch 积木）
├── README.md      # 本简介
└── docs.html      # 详细文档（语法 / 函数 / 积木）
```

## 许可

ALB 内核与扩展代码随项目分发。详见源码头部说明。