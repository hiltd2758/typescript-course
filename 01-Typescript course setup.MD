# TypeScript Installation & Setup

## 1. Core Concept

TypeScript là một superset của JavaScript thêm tính năng **type safety**. Trước khi code chạy, TypeScript sẽ kiểm tra lỗi type, giúp catch bug sớm và code an toàn hơn.

**Setup TypeScript** có nghĩa là:
1. Cài đặt compiler (tool dịch `.ts` sang `.js`)
2. Cấu hình cách compile (tsconfig.json)
3. Tạo folder structure sạch
4. Tạo scripts để build/dev code

---

## 2. Tại Sao Quan Trọng?

### Vấn đề TypeScript giải quyết:

**JavaScript vốn không có type check:**
```javascript
let count = 5;
count = "hello";  // Chạy được, nhưng logic sai! Bug chỉ lộ khi runtime.

const user = { name: "John" };
console.log(user.age);  // undefined, khó debug sau này
```

**TypeScript bắt lỗi ngay khi code:**
```typescript
let count: number = 5;
count = "hello";  // ❌ ERROR! TypeScript báo lỗi trước khi run

const user: { name: string } = { name: "John" };
console.log(user.age);  // ❌ ERROR! property không tồn tại
```

### Lợi ích:
- **Type Safety** → Catch lỗi sớm, trước production
- **Better DX** → IDE auto-complete tốt hơn, refactor dễ hơn
- **Scalability** → Project lớn dễ maintain hơn
- **Team Alignment** → Code style thống nhất qua type definitions

---

## 3. Cách Thực Hiện (Step by Step)

### Step 1: Khởi tạo Node.js Project

```bash
mkdir typescript-project
cd typescript-project
npm init -y
```

**Kết quả:** File `package.json` được tạo

```json
{
  "name": "typescript-project",
  "version": "1.0.0",
  "type": "module",
  "main": "dist/index.js"
}
```

---

### Step 2: Cài đặt TypeScript

```bash
npm install -D typescript
npm install -D @types/node
```

**Giải thích:**
- `-D` = `--save-dev` → Chỉ dùng khi dev, không cần khi deploy
- `typescript` → Compiler tool
- `@types/node` → Type definitions cho Node.js APIs (như `process`, `Buffer`, etc.)

**Kiểm tra cài đặt:**
```bash
npx tsc --version
```

---

### Step 3: Tạo TypeScript Config

```bash
npx tsc --init
```

Sửa file `tsconfig.json` để phù hợp với project:

```jsonc
{
  "compilerOptions": {
    // Compile sang ES2022 (JavaScript hiện đại, hỗ trợ async/await, optional chaining, etc.)
    "target": "es2022",
    
    // Dùng ES modules (import/export) thay vì CommonJS
    "module": "es2022",
    
    // Cách TypeScript resolve imports (bundler = tương thích với Vite, Webpack, esbuild)
    "moduleResolution": "bundler",
    
    // Bắt buộc type annotation, không cho implicit any, check cực kỳ nghiêm ngặt
    "strict": true,
    
    // Khi access array/object qua index, bắt buộc check boundary (tránh undefined)
    "noUncheckedIndexedAccess": true,
    
    // Optional property phải khai báo rõ (không cho undefined im lặng)
    "exactOptionalPropertyTypes": true,
    
    // Catch error phải explicit type (không cho any), buộc type-safe error handling
    "useUnknownInCatchVariables": true,
    
    // Bỏ qua check type trong .d.ts của node_modules (tốc độ compile nhanh hơn)
    "skipLibCheck": true,
    
    // Folder source code (input)
    "rootDir": "src",
    
    // Folder output JavaScript được compile
    "outDir": "dist"
  },
  
  // Chỉ compile những file trong folder src
  "include": ["src"]
}
```

---

### Step 4: Tạo Folder Structure

```bash
mkdir src
touch src/index.ts
```

**Structure:**
```
typescript-project/
├── src/
│   └── index.ts          # Code TypeScript của bạn
├── dist/                 # (Tự động tạo sau compile)
│   └── index.js
├── node_modules/
├── package.json
├── package-lock.json
└── tsconfig.json
```

---

### Step 5: Thêm Build Scripts

Sửa `package.json`:

```json
{
  "name": "typescript-project",
  "version": "1.0.0",
  "type": "module",
  "main": "dist/index.js",
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "dev": "tsc -w -p tsconfig.json"
  },
  "devDependencies": {
    "@types/node": "^20.x.x",
    "typescript": "^5.9.x"
  }
}
```

**Scripts:**
- `npm run build` → Compile 1 lần (dùng trước deploy)
- `npm run dev` → Watch mode (auto compile khi save file)

---

### Step 6: Viết Code Đầu Tiên

File `src/index.ts`:

```typescript
// Khai báo type
interface User {
  name: string;
  age: number;
}

const user: User = {
  name: "John",
  age: 30
};

console.log(`Hello ${user.name}, age ${user.age}`);
```

---

### Step 7: Compile & Run

```bash
# Compile TypeScript sang JavaScript
npm run build

# Chạy JavaScript output
node dist/index.js

# Output: Hello John, age 30
```

---

## 4. Câu Lệnh Thường Dùng

| Lệnh | Ý nghĩa |
|------|---------|
| `npm run build` | Compile một lần |
| `npm run dev` | Watch mode, auto compile khi save |
| `npx tsc --noEmit` | Chỉ check type, không output file |
| `npx tsc --listFiles` | Liệt kê files được compile |

---

## 5. Bước Tiếp Theo

Sau setup xong, bạn sẵn sàng học:
- **Basic Types** → `string`, `number`, `boolean`, `any`, `unknown`
- **type vs interface** → Khi dùng cái nào?
- **Union Types & Type Guards** → Xử lý multiple types
- **Generic Types** → Tái sử dụng type cho nhiều kiểu dữ liệu
- **Function Overloading** → Cùng function, khác signatures

---

## 6. Tài Liệu Tham Khảo

- [TypeScript Official Docs](https://www.typescriptlang.org/docs/)
- [tsconfig.json Reference](https://www.typescriptlang.org/tsconfig)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/)
