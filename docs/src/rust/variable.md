# Variable

## 声明

在Rust中，用`let`声明变量，并指定类型。例如：

```rust
let age:i32 = 32;
```

默认情况下，变量是不可变的。如果想让变量可变，需要在`let`后面加上`mut`关键字。例如：

```rust
let const_age:i32 = 32;
// const_age = 33;
// error: cannot assign twice to immutable variable `const_age`
let mut mutable_age:i32 = 32;
mutable_age = 33;
// This is ok.
```

除了变量声明，Rust还提供了常量`const`的声明方式。例如：

```rust
const const_age:i32 = 32;
```

常量是不可变的，并且必须在编译时已知。

```rust
let mut age:i32 = 32;

// Do something with age

const const_age:i32 = age;
// error: attempt to use a non-constant value in a constant
```

## 遮蔽

同名的变量可以被`let`声明多次，再次`let`时可以重新指定类型。

```rust
let age:i32 = 32;
println!("{}", age);
// 32
let age:i64 = 64;
println!("{}", age);
// 64
```
