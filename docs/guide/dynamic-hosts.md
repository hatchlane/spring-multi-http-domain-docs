# 動態網域

若租戶使用各自擁有的 `aa.com`、`bb.com` 等網域，可以由應用程式提供 `DynamicHostResolver`。套件不預設連接資料庫；網域查找、所有權驗證及資料表都由應用程式負責。

```java
import io.hatchlane.http.domainrouting.DynamicHostResolver;
import io.hatchlane.http.domainrouting.HostVariable;
import io.hatchlane.http.domainrouting.HttpHostMapping;
import java.util.Map;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@Configuration
class TenantDomainRoutingConfig {
    @Bean
    DynamicHostResolver tenantDomains(TenantDomainRepository repository) {
        return host -> repository.findVerifiedByHost(host)
                .map(binding -> Map.of("tenantId", binding.tenantId()));
    }
}

@RestController
@HttpHostMapping(dynamic = true)
class TenantDomainController {
    @GetMapping("/users")
    String users(@HostVariable("tenantId") String tenantId) {
        return tenantId;
    }
}
```

上例的 `TenantDomainRepository` 與 `binding` 是應用程式自己的型別，需要按實際資料模型實作。Resolver 收到已正規化的小寫 ASCII Host，回傳 `Optional.empty()` 表示沒有綁定；有綁定時回傳 `Map<String, String>`，鍵名供 `@HostVariable` 讀取。

動態解析器在單次請求中只執行一次。資料來源的綁定變更可在下一個請求生效，不須重新啟動；若要跨請求快取，請在應用程式的資料存取層處理失效機制。

固定網域路由比動態路由優先；未加網域註解的路由可作為後備。使用 `@HttpHostMapping(dynamic = true)` 卻沒有 `DynamicHostResolver` Bean，應用程式會在啟動時失敗。接受租戶自訂網域前，請先驗證網域所有權。
