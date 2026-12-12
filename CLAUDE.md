# Aghayev Agency: sayt qaydaları

Bu repoda agentliyin saytı və müştərilərə göstərilən nümunə saytlar var. Hamısı GitHub Pages-də statik sayt kimi işləyir: https://aghayev-code.github.io/subhan/

İstifadəçi ilə Azərbaycan dilində danış.

## Hər yeni və ya dəyişdirilən saytda təhlükəsizlik

Bu qaydalar istifadəçi xatırlatmasa da həmişə keçərlidir.

### Məlumatın qorunması
- Yalnız lazım olan məlumatı topla. Məsələn, WhatsApp ilə növbə formasında telefon soruşma, ad istəyə bağlı olsun.
- Müştəri məlumatını heç yerdə saxlama və heç bir serverə göndərmə. Statik saytda forma yalnız `wa.me` linki açır.
- `localStorage`-da şəxsi məlumat saxlama. Səbət kimi şəxsi olmayan məlumat olar.

### Formalar
- Hər xanaya `maxlength` qoy. Lazım olanda `required`, `type="tel"`, `type="email"` istifadə et.
- Telefon və email-i JavaScript-də də yoxla. Səhv olanda aydın Azərbaycan dilində mesaj göstər.
- WhatsApp mətnini həmişə `encodeURIComponent` ilə kodla.
- İstifadəçinin yazdığını heç vaxt `innerHTML` ilə səhifəyə yazma, `textContent` istifadə et. `innerHTML` yalnız saytın öz sabit məlumatı üçündür.

### Gizli açarlar və konfiqurasiya
- Kodda API açarı, token, parol və ya admin məlumatı olmamalıdır. Statik saytda gizli açar saxlamaq mümkün deyil: açar lazımdırsa, istifadəçiyə backend lazım olduğunu de.
- Hər commit-dən əvvəl açar, token və parol üçün kodu yoxla (`grep`).

### Brauzer təhlükəsizliyi
- Hər HTML səhifədə `<meta charset>`-dan dərhal sonra bu iki teq olsun:

```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob:; connect-src 'self'; object-src 'none'; frame-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests">
<meta name="referrer" content="strict-origin-when-cross-origin">
```

- Yeni xarici mənbə (xəritə iframe-i, analitika və s.) lazımdırsa, CSP-yə yalnız həmin konkret domeni əlavə et.
- Canlı saytda CDN skripti işlətmə (məsələn `cdn.tailwindcss.com`). CSS-i yığıb fayl kimi sayta qoy.
- `target="_blank"` olan hər linkdə `rel="noopener"` olsun.
- Nümunə saytda real biznesin domenini, izləyici sayını və ya ünvanını yazma. Canonical, og və sitemap linkləri GitHub Pages ünvanına baxsın.

### Backend, admin panel və ya verilənlər bazası lazım olsa
Statik saytdan kənara çıxanda bunlar da məcburidir:
- Daxil olan bütün məlumatı serverdə yoxla.
- Sorğularda yalnız parametrli SQL və ya ORM işlət.
- Parolları bcrypt və ya argon2 ilə saxla.
- Admin route-larını və API-ni qoru, lazım olanda rollara görə giriş qoy.
- Formaya spam qoruması və sorğu limiti əlavə et.
- Gizli açarları environment variable-da saxla.
- Yüklənən faylları yoxla və heç vaxt işə salma.
- Bazanın backup-ını qur.
- İstifadəçiyə debug məlumatı və ya xam səhv mətnini göstərmə.

## İşi bitirməzdən əvvəl
1. Saytı Playwright ilə aç: konsolda səhv və CSP bloku olmasın.
2. Formanı sına: səhv nömrə, çox uzun mətn, `<script>` kimi mətn.
3. Açar və parol axtarışını təkrarla.
4. Nəyi yoxladığını və nəyi yoxlaya bilmədiyini istifadəçiyə düz de. Yoxlanmadan "sayt tam təhlükəsizdir" demə.

## Push
- `main` branch-ə push et: `git -c push.negotiate=true push origin main`.
- Commit müəllifi: `-c user.name="Aghayev-code" -c user.email="Aghayev-code@users.noreply.github.com"`.
