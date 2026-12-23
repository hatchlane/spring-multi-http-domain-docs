# 概覽

Spring Multi HTTP Domain 讓 **Spring Boot MVC** 應用程式依請求的 Host 選擇 Controller，同時保留原本的 `@GetMapping`、`@PostMapping` 等路徑註解。例如同樣是 `GET /users`，`admin.example.com` 與 `shop.example.com` 可以交給不同方法處理。

套件提供兩種網域來源：

| 方式 | 適用情境 | 宣告方式 |
| --- | --- | --- |
| 固定或帶參數的網域模式 | 已知網域、統一的租戶子網域 | `@HttpHostMapping("admin.example.com")` 或 `@HttpHostMapping("{tenant}.example.com")` |
| 動態網域 | 租戶自訂網域，綁定資料由應用程式維護 | `@HttpHostMapping(dynamic = true)` 加上 `DynamicHostResolver` Bean |

`@HostVariable` 可以讀取模式或動態解析器提供的值。沒有加網域註解的同路徑路由，可以作為其他 Host 的後備路由。

## 適用環境

- Java 17 以上。
- Servlet 版 Spring MVC，支援 Spring Boot 3.x 與 4.x。來源專案的 CI 驗證 Boot 3.0.13、3.5.16、4.0.11、4.1.4、4.2.1。
- Boot 4 應用程式需加入 `spring-boot-starter-webmvc`。

套件透過 Spring Boot 自動組態接入 MVC，不會替應用程式管理 DNS、TLS 憑證或資料庫，也不會建立或修改 `SecurityFilterChain`。

## 接下來

1. [安裝與快速開始](/guide/getting-started)：加入 JitPack 依賴並完成第一個子網域路由。
2. [路由與變數](/guide/routing)：了解比對規則、優先順序與註解用法。
3. [動態網域](/guide/dynamic-hosts)：讓應用程式從自己的資料來源解析租戶網域。
4. [安全與疑難排解](/guide/operations)：確認 Security、反向代理與常見啟動錯誤。

資料依據：[套件原始碼與 README](https://github.com/hatchlane/spring-multi-http-domain)。
