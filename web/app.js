const khung = document.getElementById('ds');
const thongBao = document.getElementById('thong-bao');
const hienThongBao = (chu) => { thongBao.textContent = chu; };

function veDanhSach(ds) {
  khung.innerHTML = '';
  for (const mon of ds) {
    const the = document.createElement('article');
    the.className = 'mon';
    const anh = document.createElement('img');
    anh.src = 'img/' + mon.id + '.svg';
    anh.alt = '';
    const ten = document.createElement('h2');
    ten.textContent = mon.ten;
    const gia = document.createElement('p');
    gia.textContent = mon.gia.toLocaleString('vi-VN') + ' đ';
    const nut = document.createElement('button');
    nut.textContent = 'Đặt hàng';
    nut.onclick = () => datHang(mon.id);
    the.append(anh, ten, gia, nut);
    khung.append(the);
  }
}

async function datHang(sanPhamId) {
  try {
    const res = await fetch(API + '/api/don-hang', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sanPhamId }),
    });
    if (!res.ok) throw new Error(res.status);
    const don = await res.json();
    hienThongBao('Đã đặt đơn số ' + don.id);
  } catch {
    hienThongBao('Chưa gọi được máy chủ.');
  }
}

async function taiSanPham(lan = 1) {
  const cho = setTimeout(() => hienThongBao('Đang đánh thức máy chủ, chờ khoảng một phút…'), 3000);
  try {
    const res = await fetch(API + '/api/san-pham');
    if (!res.ok) throw new Error(res.status);
    veDanhSach(await res.json());
    hienThongBao('');
  } catch {
    const conThu = lan < 24; // thử lại 5 giây một lần, khoảng hai phút
    hienThongBao('Chưa gọi được máy chủ.' + (conThu ? ' Đang thử lại…' : ''));
    if (conThu) setTimeout(() => taiSanPham(lan + 1), 5000);
  } finally {
    clearTimeout(cho);
  }
}

taiSanPham();
