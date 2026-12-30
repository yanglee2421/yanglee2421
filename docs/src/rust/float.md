# Float

Float即浮点数，在计算机中用来存储带有小数点的数。float自带符号位不存在没有符号的情况。

Float只分`f32`和`f64`两种，分别对应32位和64位的浮点数。

```rust
let a = 0.1f64
// 64位浮点数
let b = 0.1f32
// 32位浮点数
let c:f32 = 0.1;
let d:f64 = 0.1;
// 显式指定类型

let e = 0.1;
// 默认是f64类型
```

除了数值以外还有一些特殊的值，比如`NaN`（Not a Number）、`Inf`和`-Inf`。

```rust
f64::MAX
f64::MIN
f64::MIN_POSITIVE
f64::EPSILON
f64::INFINITY
f64::NEG_INFINITY
f64::NAN
```
