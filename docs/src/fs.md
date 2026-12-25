`fs.constants` 是 Node.js `fs` 模块提供的一个常量对象，里面定义了文件系统操作中使用的标志（Flags）和权限常量。

它的属性比较多，可以按用途分类理解。

## **1. 文件访问权限常量**

这是你前面检查 `.db` 文件是否可写时用到的部分。

| 常量   | 值  | 含义                 |
| ------ | --- | -------------------- |
| `F_OK` | 0   | 检查文件是否存在     |
| `R_OK` | 4   | 检查是否具有读取权限 |
| `W_OK` | 2   | 检查是否具有写入权限 |
| `X_OK` | 1   | 检查是否具有执行权限 |

例如：

```
import fs from "node:fs/promises";
import { constants } from "node:fs";

await fs.access("./local.db", constants.R_OK | constants.W_OK);
```

这里的 `|` 是按位或运算，表示同时检查读取和写入权限。

注意：`X_OK` 在 Windows 上没有 Unix 系统中那么明确的意义。

## **2. 文件打开标志**

这些常量用于 `fs.open()` 等函数，决定文件如何打开。

| 常量          | 含义                             |
| ------------- | -------------------------------- |
| `O_RDONLY`    | 只读打开                         |
| `O_WRONLY`    | 只写打开                         |
| `O_RDWR`      | 读写打开                         |
| `O_CREAT`     | 文件不存在时创建                 |
| `O_EXCL`      | 配合 `O_CREAT`，文件已存在时失败 |
| `O_TRUNC`     | 打开时清空文件内容               |
| `O_APPEND`    | 写入时追加到文件末尾             |
| `O_SYNC`      | 同步写入                         |
| `O_DSYNC`     | 数据同步写入                     |
| `O_NOFOLLOW`  | 不跟随符号链接                   |
| `O_DIRECTORY` | 要求打开对象是目录（平台支持时） |

例如：

```
const handle = await fs.open(
  "./local.db",
  constants.O_RDONLY
);
```

这里以只读模式打开数据库文件。

注意：这些标志并非所有操作系统都支持，具体取决于平台。

## **3. 文件类型常量**

用于判断 `fs.stat()` 返回的 `Stats.mode`。

| 常量       | 含义               |
| ---------- | ------------------ |
| `S_IFMT`   | 提取文件类型的掩码 |
| `S_IFREG`  | 普通文件           |
| `S_IFDIR`  | 目录               |
| `S_IFCHR`  | 字符设备           |
| `S_IFBLK`  | 块设备             |
| `S_IFIFO`  | FIFO 管道          |
| `S_IFLNK`  | 符号链接           |
| `S_IFSOCK` | Socket             |

例如：

```
const info = await fs.stat("./local.db");

const isRegularFile =
  (info.mode & constants.S_IFMT) === constants.S_IFREG;
```

## **4. 文件权限常量**

这一组主要用于理解 Unix/Linux 的文件权限。

| 常量      | 含义                         |
| --------- | ---------------------------- |
| `S_IRWXU` | 所有者具有读、写、执行权限   |
| `S_IRUSR` | 所有者可读                   |
| `S_IWUSR` | 所有者可写                   |
| `S_IXUSR` | 所有者可执行                 |
| `S_IRWXG` | 所属组具有读、写、执行权限   |
| `S_IRGRP` | 所属组可读                   |
| `S_IWGRP` | 所属组可写                   |
| `S_IXGRP` | 所属组可执行                 |
| `S_IRWXO` | 其他用户具有读、写、执行权限 |
| `S_IROTH` | 其他用户可读                 |
| `S_IWOTH` | 其他用户可写                 |
| `S_IXOTH` | 其他用户可执行               |

例如：

```
const info = await fs.stat("./local.db");

const ownerCanWrite =
  (info.mode & constants.S_IWUSR) !== 0;
```

## **5. 文件复制常量**

用于 `fs.copyFile()`。

| 常量                     | 含义                              |
| ------------------------ | --------------------------------- |
| `COPYFILE_EXCL`          | 目标文件已存在时不允许覆盖        |
| `COPYFILE_FICLONE`       | 尝试使用写时复制（Copy-on-Write） |
| `COPYFILE_FICLONE_FORCE` | 强制尝试写时复制，不支持则报错    |

例如：

```
await fs.copyFile(
  "./source.db",
  "./backup.db",
  constants.COPYFILE_EXCL
);
```

## **6. 一个容易忽略的地方：Windows 与 Linux 的差异**

`fs.constants` 并不是所有平台都具有完全相同的属性。

例如：

- Windows 不支持部分 POSIX 文件类型和权限常量。
- `X_OK` 在 Windows 上实际上不执行 Unix 意义上的执行权限检查。
- `O_NOATIME` 仅适用于 Linux。
- `UV_FS_O_FILEMAP` 等仅适用于 Windows。

因此，跨平台代码不要假设每个常量都存在。

[image](https://www.google.com/s2/favicons?domain=https://nodejs.org&sz=32)

Node.js v26.15.0 Documentation

## **7. 如何查看当前 Node.js 实际提供了哪些常量？**

直接打印即可：

```
import { constants } from "node:fs";

console.table(
  Object.entries(constants).map(([name, value]) => ({
    name,
    value,
  }))
);
```

这样得到的是当前 Node.js 版本、当前操作系统实际提供的常量。

**结合你前面 SQLite 的场景，真正需要关注的其实只有：**

- `F_OK`：文件是否存在。
- `R_OK`：文件是否可读。
- `W_OK`：文件是否可写。
- `O_RDONLY`：只读打开。
- `O_RDWR`：读写打开。
- `S_IWUSR`：所有者是否具有写权限。

官方文档：[Node.js fs.constants](https://nodejs.org/api/fs.html?utm_source=chatgpt.com#fsconstants)
