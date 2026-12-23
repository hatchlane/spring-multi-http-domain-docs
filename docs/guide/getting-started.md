# 安裝與快速開始

## 安裝

公開版本由 JitPack 提供。以下的 `vX.Y.Z` 請換成[最新發布版本](https://github.com/hatchlane/spring-multi-http-domain/releases/latest)的標籤。

### Gradle

在 `settings.gradle` 加入 repository：

```groovy
dependencyResolutionManagement {
    repositories {
        mavenCentral()
        maven { url 'https://jitpack.io' }
    }
}
```

在應用程式的 `build.gradle` 加入依賴：

```groovy
dependencies {
    implementation 'com.github.hatchlane:spring-multi-http-domain:vX.Y.Z'
}
```

### Maven

在 `pom.xml` 加入：

```xml
<repositories>
  <repository>
    <id>jitpack.io</id>
    <url>https://jitpack.io</url>
  </repository>
</repositories>

<dependencies>
  <dependency>
    <groupId>com.github.hatchlane</groupId>
    <artifactId>spring-multi-http-domain</artifactId>
    <version>vX.Y.Z</version>
  </dependency>
</dependencies>
```

::: tip 本機建置座標
原始專案在本機建置時使用 `io.hatchlane` 作為 Maven group；JitPack 公開版本使用 `com.github.hatchlane`。上述安裝範例適用於 JitPack。
:::

Boot 4 應用程式另需加入 `spring-boot-starter-webmvc`。

## 建立第一個路由

在 Controller 上標記 Host 模式，方法參數用 `@HostVariable` 讀取子網域：

```java
import io.hatchlane.http.domainrouting.HostVariable;
import io.hatchlane.http.domainrouting.HttpHostMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@HttpHostMapping("${app.domains.tenant}")
public class TenantController {
    @GetMapping("/users")
    public String users(@HostVariable("tenant") String tenant) {
        return tenant;
    }
}
```

在 `application.yml` 設定模式：

```yaml
app:
  domains:
    tenant: ${TENANT_DOMAIN_PATTERN}
```

啟動前將 `TENANT_DOMAIN_PATTERN` 設為 `{tenant}.example.com`。向 `shop.example.com/users` 發出請求，方法收到的 `tenant` 就是 `shop`。

若應用程式在本機 `8080` 埠執行，可用 `curl --resolve` 測試，不必先修改 DNS：

```sh
curl --resolve shop.example.com:8080:127.0.0.1 http://shop.example.com:8080/users
```

預期回應為 `shop`。在 Windows PowerShell 可改用 `curl.exe` 執行相同參數。

`app.domains.tenant` 是此範例自行定義的設定鍵，套件沒有要求固定的鍵名。靜態網域模式在啟動時解析；設定缺少或模式無效會使啟動失敗，修改設定後須重新啟動。
