# IO

## Output

使用`println!`宏打印变量。例如：

```rust
println!("{}", age);
```

以上写法中的`{}`表示变量占位符，`{}`会被替换为`age`变量的值。如果要打印多个变量，可以使用逗号分隔：

```rust
println!("{}, {}", age, name);
```

## Format

`println!`宏支持格式化字符串，例如：

```rust
let name = "Alice";
let age = 30;
println!("{} is {:04} years old.", name, age);
// Alice is 0030 years old.
```

在`{}`中，`:04`表示将数字格式化为至少四位宽的字符串，不足部分用零填充。

更多请参考[format](./format.md)

## Input

```rust
use std::io;

let mut input = String::new();
io::stdin().read_line(&mut input).expect("Failed to read line");
```

需要从键盘读取输入时，可以使用`std::io`模块中的函数。例如，使用`read_line()`方法从标准输入（通常是键盘）中读取一行文本到字符串变量中。

注意，`read_line()`方法会在字符串末尾添加一个换行符（`\n`），如果要移除这个换行符，可以使用以下代码：

```rust
use std::io;

let mut input = String::new();
io::stdin().read_line(&mut input).expect("Failed to read line");
let input = &input.trim_end();
```

这里，`trim_end()`方法会移除字符串末尾的空白字符（包括换行符），并返回一个新的字符串切片。

`let`两次就是前文提到的变量遮蔽（shadowing），即重新定义同名变量，但不影响之前的值。

`&mut`表示这是一个可变的引用，允许`read_line()`方法修改这个字符串。

`expect`方法用于处理可能的错误，如果读取失败则程序会打印出"Failed to read line"并退出。
