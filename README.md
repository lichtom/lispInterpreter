# Lisp 解释器（lispInterpreter）

嵌入 **ALB.js** Lisp 内核的 CCW 扩展：在 Scratch 积木里直接书写并运行 Lisp 代码。

[文档](https://lichtom.github.io/lispInterpreter/docs.html) · [仓库](https://www.github.com/lichtom/lispInterpreter) · [ALB 语法详解](https://lichtom.github.io/ALB/docs.html)

## 特性

- **完整 Lisp 内核**：数字 / 字符串 / 符号 / 列表 / 向量 / 字典 / 结构体，`let`、`func`、`cond`、`match`、`defmacro` 等特殊形式，100+ 内置函数。
- **五方言**：Normal / Scheme / Racket / CommonLisp / 类JS（JSLike），可按线程单独设置；类JS 为手写 JS 子集解释器，带安全沙箱。
- **两种函数定义**：帽子脚本函数（异步触发 Scratch 脚本）与 ALB 代码函数（同步执行）；支持宏式参数（实参传代码文本不求值）。
- **函数模块化**：注册到模块、四方言导入（可带前缀）、模块变量常量、模块间拷贝等，模块表全线程共享。
- **多线程解释器**：`创建线程` 得到独立实例，可查询状态、变量、函数与返回值；执行可随时被红停止按钮中断。
- **Gandi 文件支持**：注册五方言文件类型（`.alb`/`.scm`/`.rkt`/`.lisp`/`.cl`/`.aljs`）+ Monaco 高亮，`运行文件` 直接从项目文件执行。
- **ALB 值构造与工具积木**：全部 Lisp 值类型构造（点击有 HTML 预览）、可扩展的创建列表/字典、读取任意文件内容。

## 快速开始

```lisp
注册函数 [add] 参数 ["x","y"] 代码 [(+ x y)]
(表达式 [(add 3 4)])                          ; → 7
(运行 [(let x 10) (print (* x x))] 附带变量 {} [等待完成])
```

帽子脚本函数：

```
定义 [greet] 参数 [PARAMS] 线程 [THREAD]   ← 帽子
    返回值 [表达式 [(str "你好, " name)]]

运行 [(greet)] 附带变量 {"name":"世界"} [等待完成]
说 (函数 [greet] 的返回值)
```

## 积木一览

共 41 个积木，分五组。完整说明见[文档](https://lichtom.github.io/lispInterpreter/docs.html)。

**基础组**

| 积木 | 说明 |
| --- | --- |
| `定义 [FUNC] 参数 [PARAMS] 线程 [THREAD]` | 帽子：定义脚本函数 |
| `注册函数 [FUNC] 参数 [PARAMS] [RETURN]` / `…代码 [CODE]` | 注册帽子函数 / ALB 代码函数，可扩展「到模块」参数 |
| `设置函数 [FUNC] …类似宏 [ENABLE]` | 宏式调用开关 |
| `运行 [CODE] 附带变量 [VARS] 线程 [THREAD] [ASYNC]` | 运行代码，可等待/异步 |
| `运行文件 [FILE] …` | 从 Gandi 文件菜单选文件执行，语义同「运行」 |
| `表达式 [EXPR] 附带变量 [VARS] 线程 [THREAD]` | 求值并返回结果 |
| `返回值 [VALUE]` | 帽子脚本中返回并终止 |
| `创建线程` / `线程 [THREAD] 正在运行?` | 线程创建与状态查询 |
| `函数 [FUNC] 的返回值` / `线程 [THREAD] 的返回值` | 读取最近返回值 |
| `线程 [THREAD] 的所有变量` / `所有函数` | 线程环境查询（JSON） |
| `代码 [CODE] [MODE] 是否出现问题?` | 语法 / 运行检查 |
| `设置运行时报错 [MODE]` / `设置循环 [TIMES] 次溢出` | 报错模式与循环上限 |

**高级组**（ALB 值构造，均为报告积木，点击有 HTML 预览）

`数字` `字符串` `符号` `列表` `字典` `向量` `函数 参数 [PARAMS] 代码 [BODY]` `结构体` `空值`

**解释器组**

| 积木 | 说明 |
| --- | --- |
| `设置解释器为 [TYPE] 线程 [THREAD]` | THREAD 留空=主解释器+同步所有线程；填线程 ID=单独设置该线程 |
| `获取当前解释器ID 线程 [THREAD]` | 留空返回主解释器方言；填线程返回该线程方言 |

**模块组**（导入：Normal `(use 名)`、Scheme/Racket `(import 名)`、CommonLisp `(use-package '名)`、类JS `require("名")`，均可带前缀）

`创建模块` `拷贝函数到模块` `模块间拷贝` `模块创建变量/常量` `删除模块` `设置模块 [MODULE] 的函数 [FUNC] …类似宏` `在模块运行代码` `注册模块（积木版导入）` `所有模块` `模块的所有函数`

**工具组**（可扩展参数，返回普通 JS 数据结构）

`创建列表` `创建字典` `获取文件 [FILE] 的内容`

## 安装

自定义扩展（ID `lispInterpreter`）：在 CCW / 支持自定义扩展的 Scratch 改版中「加载自定义扩展」输入 `lispInterpreter`。

## 许可

ALB 内核与扩展代码随项目分发，详见源码头部说明。