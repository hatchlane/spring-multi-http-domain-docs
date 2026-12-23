# 安全與疑難排解

## Spring Security

套件不註冊或修改 `SecurityFilterChain`。原本的路徑驗證規則仍會執行。若不同網域有不同授權規則，應用程式須自行在 Security 設定中處理 Host。

動態 Host 解析發生在 Spring Security Filter **之後**的 MVC 路由階段。若授權也取決於租戶，Security 層需要自行在更早階段取得可信的租戶資訊，不能依賴 MVC 階段才產生的 `@HostVariable`。

## 反向代理

部署在反向代理後方時，確認應用程式用於路由的 Host 符合預期。只信任由可信代理設定並清理過的 `Forwarded` 或 `X-Forwarded-*` 標頭。套件不管理 DNS 或 TLS 憑證。

## 常見問題

| 現象 | 檢查項目 |
| --- | --- |
| 啟動時找不到設定值 | 檢查 `@HttpHostMapping` 中的 `${...}` 是否有對應的設定或環境變數。 |
| 啟動時顯示網域模式無效 | 模式只能包含 Host，不含協定、連接埠、路徑；檢查變數名稱及重複宣告。 |
| 啟動時缺少 `DynamicHostResolver` | 使用 `dynamic = true` 的應用程式必須註冊一個 Resolver Bean。 |
| 讀取 `@HostVariable` 時找不到名稱 | 檢查名稱是否與 `{...}` 或 Resolver 回傳的 Map 鍵一致。 |
| 請求落到後備路由 | 檢查實際的 Host、模式是否匹配，以及 Resolver 是否回傳 `Optional.empty()`。 |

原始專案的整合測試包含固定網域、子網域變數、後備路由、動態網域與 Spring Security 的行為驗證。
