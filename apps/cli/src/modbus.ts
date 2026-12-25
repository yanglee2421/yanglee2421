// create an empty modbus client
import ModbusRTU from "modbus-serial";

/**
 * 
 *  | PLC 区域 | Modbus 功能 | 起始地址 | 说明         |
    | -------- | ----------- | -------: | ------------ |
    | **X**    | 读线圈/输入 | `0xF800` | X 输入       |
    | **Y**    | 读/写线圈   | `0xFC00` | Y 输出       |
    | **M**    | 读/写线圈   | `0x0000` | M 辅助继电器 |
    | **D**    | 读/写寄存器 | `0x0000` | D 数据寄存器 |
 * 
 */

export const handleModbus = () => {
  const client = new ModbusRTU();

  // open connection to a serial port
  client.connectRTUBuffered(
    "COM1",
    { baudRate: 9600, dataBits: 8, stopBits: 2, parity: "none" },
    async () => {
      try {
        client.setID(1);
        client.setTimeout(2000);

        for (let i = 0; i < 8; i++) {
          await client.writeCoil(0xfc00 + i, true);
        }
        const result = await client.writeCoil(0xfc00 + 0o41, true);
        console.log(result.state);

        const readCoils = await client.readCoils(0xf800, 8);
        console.log("readCoils", readCoils.data);

        const register = await client.writeRegister(0, 9999);
        console.log(register.value);
      } catch (error) {
        console.error(error);
      }
    },
  );
};
