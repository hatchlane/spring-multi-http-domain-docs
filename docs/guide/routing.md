# 路由與變數

## 宣告網域

`@HttpHostMapping` 可以放在 Controller 類別或方法上。方法上的宣告優先於類別宣告；方法仍使用 Spring MVC 的 `@GetMapping` 等註解指定 HTTP 方法與路徑。

```java
@RestController
@HttpHostMapping("{tenant}.example.com")
class SiteController {
    @GetMapping("/users")
    String users(@HostVariable("tenant") String tenant) {
        return tenant;
    }

    @GetMapping("/health")
    @HttpHostMapping("status.example.com")
    String health() {
        return "ok";
    }
}
```

網域模式只填 **Host**，例如 `admin.example.com`；不要加入 `https://`、連接埠或路徑。`{name}` 會擷取一段網域標籤，不能跨越 `.`；變數名稱須以英文字母開頭，後面可接英文字母、數字或 `_`，同一模式中不能重複。

## 相同路徑如何選擇

假設多個 Controller 都宣告 `GET /users`：

| 宣告 | `admin.example.com` | `shop.example.com` | `other.test` |
| --- | --- | --- | --- |
| `@HttpHostMapping("admin.example.com")` | 優先命中 | 不命中 | 不命中 |
| `@HttpHostMapping("{tenant}.example.com")` | 可匹配，但固定網域優先 | 命中，`tenant=shop` | 不命中 |
| 沒有 `@HttpHostMapping` | 後備 | 後備 | 命中 |

固定字面標籤越多，模式越具體；具體模式優先。同樣具體時，從右側網域標籤比較。網域比對不區分大小寫；請求 Host 會正規化為小寫 ASCII，結尾的單一 `.` 會移除。

## 讀取網域變數

`@HostVariable("tenant")` 只支援 `String` 參數。也可以省略名稱，改用 Java 參數名稱；此時應用程式必須以 `-parameters` 編譯。若參數名稱在匹配的 Host 中不存在，請求處理會報錯。明確填寫名稱通常更容易維護。

```java
String users(@HostVariable("tenant") String tenant)
```

舊版 `@DomainMapping`、`@DomainVariable` 仍可使用，但已標記為 deprecated；新程式請使用 `@HttpHostMapping`、`@HostVariable`。同一位置不要同時使用新舊網域註解。
