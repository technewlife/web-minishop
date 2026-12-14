# MiniShop: đưa web lên Internet miễn phí (3 cách)

Mã mẫu của video "Đưa website lên Internet miễn phí" (kênh TechNewLife). Đây là **bản lúc đầu**, chưa sửa lỗi nào, để bạn làm theo từng bước.

Cần: một tài khoản GitHub và ba công cụ:

- Node.js bản LTS: https://nodejs.org
- Git: https://git-scm.com/downloads
- VS Code: https://code.visualstudio.com

Trên Windows: cài Node.js và Git cứ giữ lựa chọn mặc định (không cần tích ô cài thêm công cụ của Node.js), cài xong mới mở VS Code. Nếu PowerShell chặn `npm`, đổi terminal sang Command Prompt.

## Chạy ở máy

```
cd backend
npm install
node server.js
```

Mở http://localhost:3000

## Đưa code lên GitHub

Tạo tệp `.gitignore` ở thư mục ngoài cùng, ghi một dòng `node_modules`. Tạo kho mới trên GitHub (không thêm README), rồi chạy ở thư mục ngoài cùng. Chỗ viết HOA thay bằng thông tin của bạn:

```
git config --global user.name "TEN BAN"
git config --global user.email "EMAIL-NOREPLY-CUA-BAN"
git init
git add .
git commit -m "MiniShop"
git branch -M main
git remote add origin DUONG-DAN-KHO-CUA-BAN
git push -u origin main
```

## Cách 1: Vercel (phần giao diện)

Import kho, chọn **Root Directory** là `web`, **Framework Preset** là `Other` (màn tạo dự án ghi là Application Preset). Gói Hobby chỉ dành cho việc cá nhân, không dùng để buôn bán.

## Cách 2: Render (phần xử lý)

Web Service, Root Directory `backend`, Build Command `npm install`, Start Command `node server.js`, gói Free.

**Sửa 1** (chạy được trên Render): ở **cuối** `backend/server.js`, thay dòng `app.listen` bằng:

```js
const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0');
```

**Sửa 2** (cho web ở Vercel gọi sang): chèn vào **trước** các dòng `app.get`, không phải ở cuối tệp:

```js
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', 'https://ten-cua-ban.vercel.app');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});
```

Trong sửa 2, thay địa chỉ trong dấu nháy bằng link ngắn Vercel của bạn, không có dấu `/` ở cuối. Sau đó sửa `web/config.js` thành địa chỉ Render của bạn (cũng không có `/` ở cuối).

## Cách 3: máy của bạn + Cloudflare Tunnel

### Lối tắt trên Windows

Sửa `web/config.js` thành `const API = '';`, rồi:

```
winget install --id Cloudflare.cloudflared -e
```

Trên macOS dùng `brew install cloudflared`; trên Ubuntu hoặc Debian dùng bốn lệnh ở phần "Cài cloudflared trong Ubuntu" bên dưới.

Đóng hết cửa sổ VS Code, mở lại. Terminal 1: `cd backend` rồi `node server.js`. Terminal 2: `cloudflared tunnel --url http://127.0.0.1:3000`. Xong việc bấm Control C ở cả hai, rồi `git restore web/config.js` (chưa dùng Git thì tự sửa lại dòng địa chỉ như cũ).

### Phần nâng cao: Ubuntu (WSL) + Nginx

PowerShell quyền quản trị: `wsl --install` (máy chưa có WSL, cài xong khởi động lại), hoặc `wsl --install -d Ubuntu-26.04` (đã có WSL).

Trong Ubuntu:

```bash
sudo apt update
sudo apt install -y nginx
git clone DUONG-DAN-KHO-CUA-BAN ~/minishop
sudo cp -r ~/minishop/web /var/www/minishop
sudo nano /var/www/minishop/config.js        # sửa thành: const API = '';
sudo apt install -y libatomic1
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.42.0/install.sh | bash
# đóng cửa sổ Ubuntu, mở lại
nvm install --lts
cd ~/minishop/backend && npm install && node server.js
```

Mở cửa sổ Ubuntu thứ hai, tạo cấu hình:

```bash
sudo nano /etc/nginx/sites-available/minishop
```

```nginx
server {
    listen 80 default_server;
    root /var/www/minishop;

    location /api/ {
        proxy_pass http://127.0.0.1:3000;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/minishop /etc/nginx/sites-enabled/
sudo rm /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx                   # lỗi thì: sudo service nginx restart
```

Không vào được `localhost` thì chạy `sudo service nginx start`. Nếu hiện trang của XAMPP hay IIS thì tắt chúng.

### Cài cloudflared trong Ubuntu và mở đường hầm

```bash
sudo mkdir -p --mode=0755 /usr/share/keyrings
curl -fsSL https://pkg.cloudflare.com/cloudflare-main.gpg | sudo tee /usr/share/keyrings/cloudflare-main.gpg >/dev/null
echo 'deb [signed-by=/usr/share/keyrings/cloudflare-main.gpg] https://pkg.cloudflare.com/cloudflared any main' | sudo tee /etc/apt/sources.list.d/cloudflared.list
sudo apt-get update && sudo apt-get install -y cloudflared
cloudflared tunnel --url http://127.0.0.1:80
```

## Trước khi mở máy ra Internet

Ai có link cũng vào được: đừng để dữ liệu thật, chỉ mở đúng trang web, xong việc thì tắt đường hầm. Máy công ty phải xin phép trước. MiniShop chưa có đăng nhập và database, chỉ dùng để học.
