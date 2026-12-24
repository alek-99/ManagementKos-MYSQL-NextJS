# **PRODUCT REQUIREMENT DOCUMENT (PRD)**

## **Sistem Management Kos – Kos Management System**

Dokumen PRD

Versi 1.0

# **Kos Management System**

**Sistem Pengelolaan Kos, Penghuni, Tagihan, dan Pembayaran**



Platform pengelolaan kos berbasis web dengan tiga jenis pengguna: Admin, Owner, dan Penghuni.

| Informasi         | Keterangan                    |
| ----------------- | ----------------------------- |
| Jenis aplikasi    | Web Application               |
| Database          | MySQL                         |
| Backend           | Next.js                     |
| Pengguna          | Admin, Owner, Penghuni        |
| Metode pembayaran | Transfer bank dan QRIS statis |
| Tujuan            | Digitalisasi pengelolaan kos  |

# **1. Latar Belakang**

Pengelolaan kos secara manual sering mengalami beberapa kendala, seperti pencatatan penghuni yang masih menggunakan buku, pengelolaan tagihan bulanan yang tidak terstruktur, kesulitan memantau pembayaran, dan keterlambatan dalam mengetahui penghuni yang belum melunasi tagihan.



Oleh karena itu, dibutuhkan sistem Management Kos yang membantu admin mengelola operasional kos, owner memantau kondisi bisnis kos, dan penghuni melihat serta melakukan pembayaran tagihan secara mandiri melalui sistem.



Sistem ini tidak menggunakan payment gateway. Pembayaran dilakukan melalui transfer bank atau QRIS statis yang dikelola oleh admin.

# **2. Tujuan Sistem**

1. Mempermudah admin dalam mengelola data penghuni kos.
2. Mempermudah admin dalam mengelola kamar dan tarif sewa.
3. Mempermudah pembuatan tagihan bulanan.
4. Memudahkan penghuni mengetahui tagihan yang harus dibayar.
5. Memudahkan penghuni melakukan konfirmasi pembayaran.
6. Mempermudah admin memverifikasi pembayaran.
7. Memberikan informasi keuangan dan operasional kepada owner secara real-time berdasarkan data sistem.

# **3. Aktor dan Hak Akses**

Sistem memiliki tiga aktor utama.

## **3.1 Admin**

Admin merupakan pengelola operasional sistem dan bertanggung jawab atas seluruh data kos.

| Fitur             | Hak akses                                |
| ----------------- | ---------------------------------------- |
| Dashboard         | Melihat statistik operasional            |
| Data kamar        | Tambah, edit, hapus, dan kelola kamar    |
| Data penghuni     | Tambah, edit, dan mengelola penghuni     |
| Akun pengguna     | Membuat akun penghuni dan owner          |
| Tagihan           | Membuat, mengedit, dan mengelola tagihan |
| Pembayaran        | Memverifikasi dan menolak pembayaran     |
| Metode pembayaran | Mengelola rekening dan QRIS              |
| Laporan           | Melihat laporan kos                      |
| Profil            | Mengelola profil sendiri                 |

## **3.2 Owner**

Owner adalah pemilik usaha kos yang memiliki hak akses untuk monitoring dan melihat laporan.

| Fitur         | Hak akses                         |
| ------------- | --------------------------------- |
| Dashboard     | Melihat statistik keseluruhan     |
| Data kamar    | Melihat informasi kamar           |
| Data penghuni | Melihat daftar penghuni           |
| Tagihan       | Melihat seluruh tagihan           |
| Pembayaran    | Melihat status pembayaran         |
| Laporan       | Melihat laporan pendapatan        |
| Monitoring    | Memantau performa operasional kos |

**Batasan:** Owner tidak dapat mengubah data penghuni, membuat tagihan, mengubah metode pembayaran, atau memverifikasi pembayaran.

## **3.3 Penghuni (User)**

Penghuni adalah orang yang telah terdaftar sebagai penyewa kamar kos.

| Fitur             | Hak akses                      |
| ----------------- | ------------------------------ |
| Dashboard         | Melihat informasi pribadi      |
| Profil            | Melihat data diri dan kamar    |
| Tagihan           | Melihat tagihan sendiri        |
| Pembayaran        | Mengirim konfirmasi pembayaran |
| Metode pembayaran | Melihat rekening dan QRIS      |
| Riwayat           | Melihat riwayat pembayaran     |
| Akun              | Mengubah password              |

# **4. Workflow Sistem di Dunia Nyata**

Bagian ini merupakan alur utama yang menjadi dasar pengembangan aplikasi.

## **4.1 Workflow pendaftaran penghuni kos**

Proses operasional utama

Penghuni datang langsung ke lokasi kos untuk mendaftar. Pendaftaran tidak dilakukan secara online.

\#chatgpt-mermaid-\_r_vh\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_vh\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_vh\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_vh\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_vh\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vh\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_vh\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_vh\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_vh\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_vh\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_vh\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_vh\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vh\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vh\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_vh\_ p{margin:0;}#chatgpt-mermaid-\_r_vh\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vh\_ .cluster-label text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vh\_ .cluster-label span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vh\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_vh\_ .label text,#chatgpt-mermaid-\_r_vh\_ span{fill:rgb(13, 13, 13);color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vh\_ .node rect,#chatgpt-mermaid-\_r_vh\_ .node circle,#chatgpt-mermaid-\_r_vh\_ .node ellipse,#chatgpt-mermaid-\_r_vh\_ .node polygon,#chatgpt-mermaid-\_r_vh\_ .node path{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-\_r_vh\_ .rough-node .label text,#chatgpt-mermaid-\_r_vh\_ .node .label text,#chatgpt-mermaid-\_r_vh\_ .image-shape .label,#chatgpt-mermaid-\_r_vh\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_vh\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_vh\_ .rough-node .label,#chatgpt-mermaid-\_r_vh\_ .node .label,#chatgpt-mermaid-\_r_vh\_ .image-shape .label,#chatgpt-mermaid-\_r_vh\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_vh\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_vh\_ .root .anchor path{fill:rgb(143, 143, 143)!important;stroke-width:0;stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vh\_ .arrowheadPath{fill:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vh\_ .edgePath .path{stroke:rgb(143, 143, 143);stroke-width:1px;}#chatgpt-mermaid-\_r_vh\_ .flowchart-link{stroke:rgb(143, 143, 143);fill:none;}#chatgpt-mermaid-\_r_vh\_ .edgeLabel{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_vh\_ .edgeLabel p{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_vh\_ .edgeLabel rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_vh\_ .labelBkg{background-color:rgba(252, 252, 252, 0.5);}#chatgpt-mermaid-\_r_vh\_ .cluster rect{fill:rgb(243, 243, 243);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_vh\_ .cluster text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vh\_ .cluster span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vh\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(243, 243, 243);border:1px solid rgba(0, 0, 0, 0.1);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_vh\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vh\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_vh\_ .icon-shape,#chatgpt-mermaid-\_r_vh\_ .image-shape{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_vh\_ .icon-shape p,#chatgpt-mermaid-\_r_vh\_ .image-shape p{background-color:rgb(252, 252, 252);padding:2px;}#chatgpt-mermaid-\_r_vh\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_vh\_ .image-shape .label rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_vh\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_vh\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_vh\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_vh\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_vh\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_vh\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_vh\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vh\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_vh\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_vh\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_vh\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vh\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_vh\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_vh\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vh\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_vh\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_vh\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vh\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_vh\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vh\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_vh\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_vh\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_vh\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_vh\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-width:1px;}#chatgpt-mermaid-\_r_vh\_ .node rect,#chatgpt-mermaid-\_r_vh\_ .node circle,#chatgpt-mermaid-\_r_vh\_ .node ellipse,#chatgpt-mermaid-\_r_vh\_ .node polygon,#chatgpt-mermaid-\_r_vh\_ .node path{fill:rgb(229, 243, 255);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_vh\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_vh\_ .mermaid-decision .label-container{fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_vh\_ .edgePaths .flowchart-link{stroke:rgb(143, 143, 143);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_vh\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vh\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Calon penghuni datang ke kosCalon penghuni bertemuadminAdmin menjelaskan kamar danhargaCalon penghuni setuju?Proses selesaiAdmin menginput datapenghuniAdmin memilih kamar tersediaAdmin menentukan tanggalmasukAdmin membuat akunpenghuniAdmin memberikan usernamedan passwordPenghuni resmi terdaftarPenghuni dapat login ke sistemTidakYa

**Ketentuan proses:**

- Admin menginput nama lengkap penghuni.
- Admin menginput nomor HP, alamat, dan informasi pribadi.
- Admin memilih kamar yang tersedia.
- Admin menentukan tanggal mulai menempati kamar.
- Admin membuat akun login penghuni.
- Status kamar otomatis berubah menjadi `terisi`.
- Penghuni mendapatkan informasi akun untuk login.

## **4.2 Workflow pengelolaan akun pengguna**

Admin bertanggung jawab membuat akun untuk penghuni dan owner.

\#chatgpt-mermaid-\_r_vi\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_vi\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_vi\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_vi\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_vi\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vi\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_vi\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_vi\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_vi\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_vi\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_vi\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_vi\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vi\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vi\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_vi\_ p{margin:0;}#chatgpt-mermaid-\_r_vi\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vi\_ .cluster-label text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vi\_ .cluster-label span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vi\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_vi\_ .label text,#chatgpt-mermaid-\_r_vi\_ span{fill:rgb(13, 13, 13);color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vi\_ .node rect,#chatgpt-mermaid-\_r_vi\_ .node circle,#chatgpt-mermaid-\_r_vi\_ .node ellipse,#chatgpt-mermaid-\_r_vi\_ .node polygon,#chatgpt-mermaid-\_r_vi\_ .node path{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-\_r_vi\_ .rough-node .label text,#chatgpt-mermaid-\_r_vi\_ .node .label text,#chatgpt-mermaid-\_r_vi\_ .image-shape .label,#chatgpt-mermaid-\_r_vi\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_vi\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_vi\_ .rough-node .label,#chatgpt-mermaid-\_r_vi\_ .node .label,#chatgpt-mermaid-\_r_vi\_ .image-shape .label,#chatgpt-mermaid-\_r_vi\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_vi\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_vi\_ .root .anchor path{fill:rgb(143, 143, 143)!important;stroke-width:0;stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vi\_ .arrowheadPath{fill:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vi\_ .edgePath .path{stroke:rgb(143, 143, 143);stroke-width:1px;}#chatgpt-mermaid-\_r_vi\_ .flowchart-link{stroke:rgb(143, 143, 143);fill:none;}#chatgpt-mermaid-\_r_vi\_ .edgeLabel{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_vi\_ .edgeLabel p{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_vi\_ .edgeLabel rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_vi\_ .labelBkg{background-color:rgba(252, 252, 252, 0.5);}#chatgpt-mermaid-\_r_vi\_ .cluster rect{fill:rgb(243, 243, 243);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_vi\_ .cluster text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vi\_ .cluster span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vi\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(243, 243, 243);border:1px solid rgba(0, 0, 0, 0.1);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_vi\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vi\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_vi\_ .icon-shape,#chatgpt-mermaid-\_r_vi\_ .image-shape{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_vi\_ .icon-shape p,#chatgpt-mermaid-\_r_vi\_ .image-shape p{background-color:rgb(252, 252, 252);padding:2px;}#chatgpt-mermaid-\_r_vi\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_vi\_ .image-shape .label rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_vi\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_vi\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_vi\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_vi\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_vi\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_vi\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_vi\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vi\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_vi\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_vi\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_vi\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vi\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_vi\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_vi\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vi\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_vi\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_vi\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vi\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_vi\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vi\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_vi\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_vi\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_vi\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_vi\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-width:1px;}#chatgpt-mermaid-\_r_vi\_ .node rect,#chatgpt-mermaid-\_r_vi\_ .node circle,#chatgpt-mermaid-\_r_vi\_ .node ellipse,#chatgpt-mermaid-\_r_vi\_ .node polygon,#chatgpt-mermaid-\_r_vi\_ .node path{fill:rgb(229, 243, 255);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_vi\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_vi\_ .mermaid-decision .label-container{fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_vi\_ .edgePaths .flowchart-link{stroke:rgb(143, 143, 143);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_vi\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vi\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Admin membuka menupenggunaPilih tambah penggunaInput nama, email, passwordPilih roleJenis akunHubungkan dengan datapenghuniBuat akun ownerSimpan akunAkun aktifPengguna dapat loginPenghuniOwner

Ketentuan:

- Akun admin dapat disediakan melalui seeder atau dibuat oleh administrator utama.
- Admin dapat membuat akun owner.
- Admin membuat akun penghuni setelah data penghuni dicatat.
- Satu akun penghuni terhubung dengan satu data penghuni.
- Password harus disimpan dalam bentuk hash.
- Admin dapat menonaktifkan akun jika diperlukan.

## **4.3 Workflow pengelolaan kamar**

Admin mengelola semua kamar yang tersedia.

\#chatgpt-mermaid-\_r_vj\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_vj\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_vj\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_vj\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_vj\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vj\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_vj\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_vj\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_vj\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_vj\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_vj\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_vj\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vj\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vj\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_vj\_ p{margin:0;}#chatgpt-mermaid-\_r_vj\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vj\_ .cluster-label text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vj\_ .cluster-label span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vj\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_vj\_ .label text,#chatgpt-mermaid-\_r_vj\_ span{fill:rgb(13, 13, 13);color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vj\_ .node rect,#chatgpt-mermaid-\_r_vj\_ .node circle,#chatgpt-mermaid-\_r_vj\_ .node ellipse,#chatgpt-mermaid-\_r_vj\_ .node polygon,#chatgpt-mermaid-\_r_vj\_ .node path{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-\_r_vj\_ .rough-node .label text,#chatgpt-mermaid-\_r_vj\_ .node .label text,#chatgpt-mermaid-\_r_vj\_ .image-shape .label,#chatgpt-mermaid-\_r_vj\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_vj\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_vj\_ .rough-node .label,#chatgpt-mermaid-\_r_vj\_ .node .label,#chatgpt-mermaid-\_r_vj\_ .image-shape .label,#chatgpt-mermaid-\_r_vj\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_vj\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_vj\_ .root .anchor path{fill:rgb(143, 143, 143)!important;stroke-width:0;stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vj\_ .arrowheadPath{fill:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vj\_ .edgePath .path{stroke:rgb(143, 143, 143);stroke-width:1px;}#chatgpt-mermaid-\_r_vj\_ .flowchart-link{stroke:rgb(143, 143, 143);fill:none;}#chatgpt-mermaid-\_r_vj\_ .edgeLabel{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_vj\_ .edgeLabel p{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_vj\_ .edgeLabel rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_vj\_ .labelBkg{background-color:rgba(252, 252, 252, 0.5);}#chatgpt-mermaid-\_r_vj\_ .cluster rect{fill:rgb(243, 243, 243);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_vj\_ .cluster text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vj\_ .cluster span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vj\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(243, 243, 243);border:1px solid rgba(0, 0, 0, 0.1);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_vj\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vj\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_vj\_ .icon-shape,#chatgpt-mermaid-\_r_vj\_ .image-shape{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_vj\_ .icon-shape p,#chatgpt-mermaid-\_r_vj\_ .image-shape p{background-color:rgb(252, 252, 252);padding:2px;}#chatgpt-mermaid-\_r_vj\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_vj\_ .image-shape .label rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_vj\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_vj\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_vj\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_vj\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_vj\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_vj\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_vj\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vj\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_vj\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_vj\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_vj\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vj\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_vj\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_vj\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vj\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_vj\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_vj\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vj\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_vj\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vj\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_vj\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_vj\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_vj\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_vj\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-width:1px;}#chatgpt-mermaid-\_r_vj\_ .node rect,#chatgpt-mermaid-\_r_vj\_ .node circle,#chatgpt-mermaid-\_r_vj\_ .node ellipse,#chatgpt-mermaid-\_r_vj\_ .node polygon,#chatgpt-mermaid-\_r_vj\_ .node path{fill:rgb(229, 243, 255);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_vj\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_vj\_ .mermaid-decision .label-container{fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_vj\_ .edgePaths .flowchart-link{stroke:rgb(143, 143, 143);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_vj\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vj\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Admin membuka menu kamarTambah kamarInput nomor dan nama kamarInput harga bulananInput fasilitasSimpan kamarKamar tersediaPenghuni menempati kamarKamar terisiPenghuni keluarKamar tersedia kembali

Status kamar:

- `tersedia`
- `terisi`
- `perbaikan`

Harga kamar digunakan sebagai referensi saat admin membuat tagihan bulanan.

## **4.4 Workflow pengelolaan tagihan bulanan**

Admin bertanggung jawab membuat tagihan untuk setiap penghuni yang masih aktif.

Fitur inti

\#chatgpt-mermaid-\_r_vk\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_vk\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_vk\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_vk\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_vk\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vk\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_vk\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_vk\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_vk\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_vk\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_vk\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_vk\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vk\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vk\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_vk\_ p{margin:0;}#chatgpt-mermaid-\_r_vk\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vk\_ .cluster-label text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vk\_ .cluster-label span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vk\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_vk\_ .label text,#chatgpt-mermaid-\_r_vk\_ span{fill:rgb(13, 13, 13);color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vk\_ .node rect,#chatgpt-mermaid-\_r_vk\_ .node circle,#chatgpt-mermaid-\_r_vk\_ .node ellipse,#chatgpt-mermaid-\_r_vk\_ .node polygon,#chatgpt-mermaid-\_r_vk\_ .node path{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-\_r_vk\_ .rough-node .label text,#chatgpt-mermaid-\_r_vk\_ .node .label text,#chatgpt-mermaid-\_r_vk\_ .image-shape .label,#chatgpt-mermaid-\_r_vk\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_vk\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_vk\_ .rough-node .label,#chatgpt-mermaid-\_r_vk\_ .node .label,#chatgpt-mermaid-\_r_vk\_ .image-shape .label,#chatgpt-mermaid-\_r_vk\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_vk\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_vk\_ .root .anchor path{fill:rgb(143, 143, 143)!important;stroke-width:0;stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vk\_ .arrowheadPath{fill:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vk\_ .edgePath .path{stroke:rgb(143, 143, 143);stroke-width:1px;}#chatgpt-mermaid-\_r_vk\_ .flowchart-link{stroke:rgb(143, 143, 143);fill:none;}#chatgpt-mermaid-\_r_vk\_ .edgeLabel{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_vk\_ .edgeLabel p{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_vk\_ .edgeLabel rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_vk\_ .labelBkg{background-color:rgba(252, 252, 252, 0.5);}#chatgpt-mermaid-\_r_vk\_ .cluster rect{fill:rgb(243, 243, 243);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_vk\_ .cluster text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vk\_ .cluster span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vk\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(243, 243, 243);border:1px solid rgba(0, 0, 0, 0.1);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_vk\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vk\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_vk\_ .icon-shape,#chatgpt-mermaid-\_r_vk\_ .image-shape{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_vk\_ .icon-shape p,#chatgpt-mermaid-\_r_vk\_ .image-shape p{background-color:rgb(252, 252, 252);padding:2px;}#chatgpt-mermaid-\_r_vk\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_vk\_ .image-shape .label rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_vk\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_vk\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_vk\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_vk\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_vk\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_vk\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_vk\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vk\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_vk\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_vk\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_vk\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vk\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_vk\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_vk\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vk\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_vk\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_vk\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vk\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_vk\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vk\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_vk\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_vk\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_vk\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_vk\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-width:1px;}#chatgpt-mermaid-\_r_vk\_ .node rect,#chatgpt-mermaid-\_r_vk\_ .node circle,#chatgpt-mermaid-\_r_vk\_ .node ellipse,#chatgpt-mermaid-\_r_vk\_ .node polygon,#chatgpt-mermaid-\_r_vk\_ .node path{fill:rgb(229, 243, 255);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_vk\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_vk\_ .mermaid-decision .label-container{fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_vk\_ .edgePaths .flowchart-link{stroke:rgb(143, 143, 143);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_vk\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vk\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Admin membuka menutagihanPilih penghuniSistem menampilkan kamardan hargaAdmin menentukan bulantagihanAdmin menentukan nominalAdmin menentukan tanggaljatuh tempoAdmin menyimpan tagihanTagihan diterbitkanPenghuni dapat melihattagihanPenghuni melakukanpembayaran

Informasi yang harus tersedia pada setiap tagihan:

| Informasi       | Contoh        |
| --------------- | ------------- |
| Kode tagihan    | INV-KOS-001   |
| Nama penghuni   | Ahmad         |
| Kamar           | A01           |
| Periode         | Januari 2027  |
| Nominal         | Rp800.000     |
| Tanggal tagihan | 01-01-2027    |
| Jatuh tempo     | 10-01-2027    |
| Status          | Belum dibayar |

Ketentuan bisnis:

1. Admin dapat membuat tagihan satu penghuni atau beberapa penghuni sekaligus.
2. Sistem mengambil harga kamar sebagai nominal awal.
3. Admin dapat menyesuaikan nominal sebelum tagihan disimpan.
4. Satu penghuni tidak boleh mendapatkan tagihan ganda pada bulan dan tahun yang sama.
5. Penghuni hanya dapat melihat tagihan miliknya.
6. Tagihan yang sudah lunas tidak dapat diubah sembarangan.

## **4.5 Workflow pengelolaan metode pembayaran**

Admin dapat mengatur metode pembayaran yang akan digunakan penghuni.

\#chatgpt-mermaid-\_r_vl\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_vl\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_vl\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_vl\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_vl\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vl\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_vl\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_vl\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_vl\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_vl\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_vl\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_vl\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vl\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vl\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_vl\_ p{margin:0;}#chatgpt-mermaid-\_r_vl\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vl\_ .cluster-label text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vl\_ .cluster-label span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vl\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_vl\_ .label text,#chatgpt-mermaid-\_r_vl\_ span{fill:rgb(13, 13, 13);color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vl\_ .node rect,#chatgpt-mermaid-\_r_vl\_ .node circle,#chatgpt-mermaid-\_r_vl\_ .node ellipse,#chatgpt-mermaid-\_r_vl\_ .node polygon,#chatgpt-mermaid-\_r_vl\_ .node path{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-\_r_vl\_ .rough-node .label text,#chatgpt-mermaid-\_r_vl\_ .node .label text,#chatgpt-mermaid-\_r_vl\_ .image-shape .label,#chatgpt-mermaid-\_r_vl\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_vl\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_vl\_ .rough-node .label,#chatgpt-mermaid-\_r_vl\_ .node .label,#chatgpt-mermaid-\_r_vl\_ .image-shape .label,#chatgpt-mermaid-\_r_vl\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_vl\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_vl\_ .root .anchor path{fill:rgb(143, 143, 143)!important;stroke-width:0;stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vl\_ .arrowheadPath{fill:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vl\_ .edgePath .path{stroke:rgb(143, 143, 143);stroke-width:1px;}#chatgpt-mermaid-\_r_vl\_ .flowchart-link{stroke:rgb(143, 143, 143);fill:none;}#chatgpt-mermaid-\_r_vl\_ .edgeLabel{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_vl\_ .edgeLabel p{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_vl\_ .edgeLabel rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_vl\_ .labelBkg{background-color:rgba(252, 252, 252, 0.5);}#chatgpt-mermaid-\_r_vl\_ .cluster rect{fill:rgb(243, 243, 243);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_vl\_ .cluster text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vl\_ .cluster span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vl\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(243, 243, 243);border:1px solid rgba(0, 0, 0, 0.1);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_vl\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vl\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_vl\_ .icon-shape,#chatgpt-mermaid-\_r_vl\_ .image-shape{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_vl\_ .icon-shape p,#chatgpt-mermaid-\_r_vl\_ .image-shape p{background-color:rgb(252, 252, 252);padding:2px;}#chatgpt-mermaid-\_r_vl\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_vl\_ .image-shape .label rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_vl\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_vl\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_vl\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_vl\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_vl\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_vl\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_vl\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vl\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_vl\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_vl\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_vl\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vl\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_vl\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_vl\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vl\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_vl\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_vl\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vl\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_vl\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vl\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_vl\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_vl\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_vl\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_vl\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-width:1px;}#chatgpt-mermaid-\_r_vl\_ .node rect,#chatgpt-mermaid-\_r_vl\_ .node circle,#chatgpt-mermaid-\_r_vl\_ .node ellipse,#chatgpt-mermaid-\_r_vl\_ .node polygon,#chatgpt-mermaid-\_r_vl\_ .node path{fill:rgb(229, 243, 255);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_vl\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_vl\_ .mermaid-decision .label-container{fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_vl\_ .edgePaths .flowchart-link{stroke:rgb(143, 143, 143);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_vl\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vl\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Admin membuka metodepembayaranPilih tambah atau editJenis pembayaranInput nama bankInput nomor rekeningInput nama pemilikUpload gambar QRISSimpan konfigurasiMetode aktifPenghuni melihat metodepembayaranTransferQRIS

**Metode transfer:**

- Nama bank.
- Nomor rekening.
- Nama pemilik rekening.
- Instruksi pembayaran.

**Metode QRIS:**

- Nama merchant.
- Upload gambar QRIS.
- Instruksi pembayaran.

Admin dapat mengaktifkan dan menonaktifkan metode pembayaran.



QRIS menggunakan gambar statis yang diunggah admin, bukan QRIS dinamis yang menghasilkan kode unik untuk setiap tagihan.

## **4.6 Workflow pembayaran oleh penghuni**

Ini adalah alur utama dari sisi penghuni.

\#chatgpt-mermaid-\_r_vm\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_vm\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_vm\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_vm\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_vm\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vm\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_vm\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_vm\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_vm\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_vm\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_vm\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_vm\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vm\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vm\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_vm\_ p{margin:0;}#chatgpt-mermaid-\_r_vm\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vm\_ .cluster-label text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vm\_ .cluster-label span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vm\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_vm\_ .label text,#chatgpt-mermaid-\_r_vm\_ span{fill:rgb(13, 13, 13);color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vm\_ .node rect,#chatgpt-mermaid-\_r_vm\_ .node circle,#chatgpt-mermaid-\_r_vm\_ .node ellipse,#chatgpt-mermaid-\_r_vm\_ .node polygon,#chatgpt-mermaid-\_r_vm\_ .node path{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-\_r_vm\_ .rough-node .label text,#chatgpt-mermaid-\_r_vm\_ .node .label text,#chatgpt-mermaid-\_r_vm\_ .image-shape .label,#chatgpt-mermaid-\_r_vm\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_vm\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_vm\_ .rough-node .label,#chatgpt-mermaid-\_r_vm\_ .node .label,#chatgpt-mermaid-\_r_vm\_ .image-shape .label,#chatgpt-mermaid-\_r_vm\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_vm\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_vm\_ .root .anchor path{fill:rgb(143, 143, 143)!important;stroke-width:0;stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vm\_ .arrowheadPath{fill:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vm\_ .edgePath .path{stroke:rgb(143, 143, 143);stroke-width:1px;}#chatgpt-mermaid-\_r_vm\_ .flowchart-link{stroke:rgb(143, 143, 143);fill:none;}#chatgpt-mermaid-\_r_vm\_ .edgeLabel{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_vm\_ .edgeLabel p{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_vm\_ .edgeLabel rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_vm\_ .labelBkg{background-color:rgba(252, 252, 252, 0.5);}#chatgpt-mermaid-\_r_vm\_ .cluster rect{fill:rgb(243, 243, 243);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_vm\_ .cluster text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vm\_ .cluster span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vm\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(243, 243, 243);border:1px solid rgba(0, 0, 0, 0.1);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_vm\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vm\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_vm\_ .icon-shape,#chatgpt-mermaid-\_r_vm\_ .image-shape{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_vm\_ .icon-shape p,#chatgpt-mermaid-\_r_vm\_ .image-shape p{background-color:rgb(252, 252, 252);padding:2px;}#chatgpt-mermaid-\_r_vm\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_vm\_ .image-shape .label rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_vm\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_vm\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_vm\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_vm\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_vm\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_vm\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_vm\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vm\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_vm\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_vm\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_vm\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vm\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_vm\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_vm\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vm\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_vm\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_vm\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vm\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_vm\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vm\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_vm\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_vm\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_vm\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_vm\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-width:1px;}#chatgpt-mermaid-\_r_vm\_ .node rect,#chatgpt-mermaid-\_r_vm\_ .node circle,#chatgpt-mermaid-\_r_vm\_ .node ellipse,#chatgpt-mermaid-\_r_vm\_ .node polygon,#chatgpt-mermaid-\_r_vm\_ .node path{fill:rgb(229, 243, 255);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_vm\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_vm\_ .mermaid-decision .label-container{fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_vm\_ .edgePaths .flowchart-link{stroke:rgb(143, 143, 143);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_vm\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vm\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Penghuni loginBuka menu tagihanPilih tagihan belum lunasLihat nominal dan jatuh tempoPilih metode pembayaranMetodeLihat rekening tujuanLihat gambar QRISMelakukan pembayaranUpload bukti pembayaranInput nominal dan tanggalbayarKirim konfirmasiStatus menunggu verifikasiAdmin memeriksa pembayaranTransferQRIS

Ketentuan:

- Penghuni hanya dapat melakukan pembayaran atas tagihannya sendiri.
- Penghuni dapat memilih transfer atau QRIS.
- Penghuni mengisi nominal pembayaran.
- Penghuni mengunggah bukti pembayaran.
- Penghuni mengirim konfirmasi.
- Sistem mengubah status pembayaran menjadi `menunggu`.
- Tagihan belum otomatis lunas ketika penghuni mengirim bukti.

## **4.7 Workflow verifikasi pembayaran oleh admin**

\#chatgpt-mermaid-\_r_vn\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_vn\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_vn\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_vn\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_vn\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vn\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_vn\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_vn\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_vn\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_vn\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_vn\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_vn\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vn\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vn\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_vn\_ p{margin:0;}#chatgpt-mermaid-\_r_vn\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vn\_ .cluster-label text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vn\_ .cluster-label span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vn\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_vn\_ .label text,#chatgpt-mermaid-\_r_vn\_ span{fill:rgb(13, 13, 13);color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vn\_ .node rect,#chatgpt-mermaid-\_r_vn\_ .node circle,#chatgpt-mermaid-\_r_vn\_ .node ellipse,#chatgpt-mermaid-\_r_vn\_ .node polygon,#chatgpt-mermaid-\_r_vn\_ .node path{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-\_r_vn\_ .rough-node .label text,#chatgpt-mermaid-\_r_vn\_ .node .label text,#chatgpt-mermaid-\_r_vn\_ .image-shape .label,#chatgpt-mermaid-\_r_vn\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_vn\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_vn\_ .rough-node .label,#chatgpt-mermaid-\_r_vn\_ .node .label,#chatgpt-mermaid-\_r_vn\_ .image-shape .label,#chatgpt-mermaid-\_r_vn\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_vn\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_vn\_ .root .anchor path{fill:rgb(143, 143, 143)!important;stroke-width:0;stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vn\_ .arrowheadPath{fill:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vn\_ .edgePath .path{stroke:rgb(143, 143, 143);stroke-width:1px;}#chatgpt-mermaid-\_r_vn\_ .flowchart-link{stroke:rgb(143, 143, 143);fill:none;}#chatgpt-mermaid-\_r_vn\_ .edgeLabel{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_vn\_ .edgeLabel p{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_vn\_ .edgeLabel rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_vn\_ .labelBkg{background-color:rgba(252, 252, 252, 0.5);}#chatgpt-mermaid-\_r_vn\_ .cluster rect{fill:rgb(243, 243, 243);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_vn\_ .cluster text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vn\_ .cluster span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vn\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(243, 243, 243);border:1px solid rgba(0, 0, 0, 0.1);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_vn\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vn\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_vn\_ .icon-shape,#chatgpt-mermaid-\_r_vn\_ .image-shape{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_vn\_ .icon-shape p,#chatgpt-mermaid-\_r_vn\_ .image-shape p{background-color:rgb(252, 252, 252);padding:2px;}#chatgpt-mermaid-\_r_vn\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_vn\_ .image-shape .label rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_vn\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_vn\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_vn\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_vn\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_vn\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_vn\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_vn\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vn\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_vn\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_vn\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_vn\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vn\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_vn\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_vn\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vn\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_vn\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_vn\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vn\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_vn\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vn\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_vn\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_vn\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_vn\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_vn\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-width:1px;}#chatgpt-mermaid-\_r_vn\_ .node rect,#chatgpt-mermaid-\_r_vn\_ .node circle,#chatgpt-mermaid-\_r_vn\_ .node ellipse,#chatgpt-mermaid-\_r_vn\_ .node polygon,#chatgpt-mermaid-\_r_vn\_ .node path{fill:rgb(229, 243, 255);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_vn\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_vn\_ .mermaid-decision .label-container{fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_vn\_ .edgePaths .flowchart-link{stroke:rgb(143, 143, 143);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_vn\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vn\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Admin membuka pembayaranLihat pembayaran menungguPeriksa bukti pembayaranPeriksa nominal dan dataPembayaran valid?Admin menyetujuiAdmin menolakStatus pembayaran disetujuiTagihan menjadi lunasStatus pembayaran ditolakTagihan tetap belum lunasPenghuni melakukanpembayaran ulangYaTidak

Ketentuan:

- Admin wajib memeriksa bukti pembayaran.
- Pembayaran yang disetujui akan membuat tagihan lunas jika jumlah pembayaran sudah memenuhi nominal tagihan.
- Pembayaran yang ditolak wajib memiliki alasan penolakan.
- Penghuni dapat melihat alasan penolakan.
- Penghuni dapat mengirim konfirmasi pembayaran ulang.

**Catatan:** Untuk versi sederhana, satu tagihan dilunasi melalui satu pembayaran penuh. Pembayaran parsial belum termasuk fitur versi pertama.

## **4.8 Workflow monitoring owner**

Owner tidak terlibat langsung dalam operasional pembayaran, tetapi dapat melihat seluruh aktivitas dan kondisi bisnis kos.

\#chatgpt-mermaid-\_r_vo\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_vo\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_vo\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_vo\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_vo\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vo\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_vo\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_vo\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_vo\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_vo\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_vo\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_vo\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vo\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vo\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_vo\_ p{margin:0;}#chatgpt-mermaid-\_r_vo\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vo\_ .cluster-label text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vo\_ .cluster-label span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vo\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_vo\_ .label text,#chatgpt-mermaid-\_r_vo\_ span{fill:rgb(13, 13, 13);color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vo\_ .node rect,#chatgpt-mermaid-\_r_vo\_ .node circle,#chatgpt-mermaid-\_r_vo\_ .node ellipse,#chatgpt-mermaid-\_r_vo\_ .node polygon,#chatgpt-mermaid-\_r_vo\_ .node path{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-\_r_vo\_ .rough-node .label text,#chatgpt-mermaid-\_r_vo\_ .node .label text,#chatgpt-mermaid-\_r_vo\_ .image-shape .label,#chatgpt-mermaid-\_r_vo\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_vo\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_vo\_ .rough-node .label,#chatgpt-mermaid-\_r_vo\_ .node .label,#chatgpt-mermaid-\_r_vo\_ .image-shape .label,#chatgpt-mermaid-\_r_vo\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_vo\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_vo\_ .root .anchor path{fill:rgb(143, 143, 143)!important;stroke-width:0;stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vo\_ .arrowheadPath{fill:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vo\_ .edgePath .path{stroke:rgb(143, 143, 143);stroke-width:1px;}#chatgpt-mermaid-\_r_vo\_ .flowchart-link{stroke:rgb(143, 143, 143);fill:none;}#chatgpt-mermaid-\_r_vo\_ .edgeLabel{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_vo\_ .edgeLabel p{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_vo\_ .edgeLabel rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_vo\_ .labelBkg{background-color:rgba(252, 252, 252, 0.5);}#chatgpt-mermaid-\_r_vo\_ .cluster rect{fill:rgb(243, 243, 243);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_vo\_ .cluster text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vo\_ .cluster span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vo\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(243, 243, 243);border:1px solid rgba(0, 0, 0, 0.1);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_vo\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_vo\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_vo\_ .icon-shape,#chatgpt-mermaid-\_r_vo\_ .image-shape{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_vo\_ .icon-shape p,#chatgpt-mermaid-\_r_vo\_ .image-shape p{background-color:rgb(252, 252, 252);padding:2px;}#chatgpt-mermaid-\_r_vo\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_vo\_ .image-shape .label rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_vo\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_vo\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_vo\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_vo\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_vo\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_vo\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_vo\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vo\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_vo\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_vo\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_vo\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vo\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_vo\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_vo\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vo\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_vo\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_vo\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vo\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_vo\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vo\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_vo\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_vo\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_vo\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_vo\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-width:1px;}#chatgpt-mermaid-\_r_vo\_ .node rect,#chatgpt-mermaid-\_r_vo\_ .node circle,#chatgpt-mermaid-\_r_vo\_ .node ellipse,#chatgpt-mermaid-\_r_vo\_ .node polygon,#chatgpt-mermaid-\_r_vo\_ .node path{fill:rgb(229, 243, 255);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_vo\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_vo\_ .mermaid-decision .label-container{fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_vo\_ .edgePaths .flowchart-link{stroke:rgb(143, 143, 143);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_vo\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_vo\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Owner loginDashboard monitoringStatistik kamarStatistik penghuniStatistik tagihanStatistik pembayaranLaporan pendapatanMonitoring bisnis kos

Informasi dashboard owner:

- Total kamar.
- Kamar tersedia.
- Kamar terisi.
- Total penghuni aktif.
- Total tagihan bulan berjalan.
- Total tagihan belum lunas.
- Pembayaran menunggu verifikasi.
- Total pembayaran berhasil.
- Pendapatan per bulan.

# **5. Daftar Modul Sistem**

| No. | Modul                 | Admin      | Owner | Penghuni            |
| --- | --------------------- | ---------- | ----- | ------------------- |
| 1   | Dashboard             | CRUD/lihat | Lihat | Lihat               |
| 2   | Manajemen kamar       | CRUD       | Lihat | Lihat kamar sendiri |
| 3   | Manajemen penghuni    | CRUD       | Lihat | Profil sendiri      |
| 4   | Manajemen akun        | CRUD       | Lihat | Ubah password       |
| 5   | Manajemen tagihan     | CRUD       | Lihat | Lihat sendiri       |
| 6   | Metode pembayaran     | CRUD       | Lihat | Lihat               |
| 7   | Konfirmasi pembayaran | Verifikasi | Lihat | Input               |
| 8   | Riwayat pembayaran    | Lihat      | Lihat | Lihat sendiri       |
| 9   | Laporan keuangan      | Lihat      | Lihat | -                   |

# **6. Status Data dalam Sistem**

Agar pengelolaan lebih terstruktur, setiap data memiliki status.



**Status kamar**

- Tersedia
- Terisi
- Perbaikan

**Status penghuni**

- Aktif
- Keluar

**Status tagihan**

- Belum bayar
- Menunggu verifikasi
- Lunas
- Terlambat

**Status pembayaran**

- Menunggu
- Disetujui
- Ditolak

# **7. Struktur Halaman Aplikasi**

## **Admin Dashboard**

**KOS MANAGEMENT**

Admin

# **24**

Total kamar

# **18**

Penghuni aktif

# **18**

Tagihan bulan ini

# **4**

Menunggu verifikasi

**Menu navigasi**

- Dashboard
- Data Kamar
- Data Penghuni
- Data Pengguna
- Tagihan
- Pembayaran
- Metode Pembayaran
- Laporan
- Pengaturan Profil

  Ilustrasi susunan dashboard dan menu, bukan data operasional aktual.

## **Owner Dashboard**

- Dashboard monitoring.
- Statistik kamar.
- Statistik penghuni.
- Monitoring tagihan.
- Monitoring pembayaran.
- Laporan pendapatan.
- Profil owner.

## **Penghuni Dashboard**

- Dashboard.
- Profil Saya.
- Informasi Kamar.
- Tagihan Saya.
- Pembayaran.
- Riwayat Pembayaran.
- Pengaturan Akun.

# **8. Business Rules (Aturan Bisnis)**

Aturan berikut wajib diterapkan pada aplikasi:

1. Penghuni hanya dapat didaftarkan oleh admin.
2. Admin harus memilih kamar berstatus tersedia ketika mendaftarkan penghuni.
3. Satu kamar hanya boleh memiliki satu penghuni aktif untuk rancangan sistem sederhana ini.
4. Ketika penghuni masuk, status kamar menjadi terisi.
5. Ketika penghuni keluar, status kamar menjadi tersedia.
6. Hanya admin yang dapat membuat tagihan.
7. Tagihan dibuat berdasarkan penghuni aktif.
8. Tagihan tidak boleh duplikat pada periode yang sama untuk penghuni yang sama.
9. Penghuni tidak dapat melihat tagihan penghuni lain.
10. Penghuni harus mengirim bukti pembayaran.
11. Admin harus melakukan verifikasi pembayaran.
12. Tagihan hanya berstatus lunas jika pembayaran disetujui dan nominalnya mencukupi.
13. Owner hanya dapat melihat data dan laporan.
14. Perubahan metode pembayaran hanya dapat dilakukan admin.
15. Bukti pembayaran harus disimpan secara aman dan hanya dapat diakses pengguna yang berwenang.

# **9. Kebutuhan Non-Fungsional**

| Kebutuhan | Deskripsi                                       |
| --------- | ----------------------------------------------- |
| Keamanan  | Autentikasi dan role-based access control       |
| Password  | Menggunakan bcrypt atau Argon2                  |
| Responsif | Mendukung desktop, tablet, dan HP               |
| Database  | MySQL                                           |
| Validasi  | Validasi seluruh input                          |
| Upload    | Mendukung gambar bukti pembayaran dan QRIS      |
| Privasi   | Data penghuni tidak dapat diakses penghuni lain |
| Audit     | Mencatat admin yang memverifikasi pembayaran    |

# **10. Ruang Lingkup Pengembangan (MVP)**

Agar pengembangan tidak melebar, berikut fitur yang masuk versi pertama.

**Prioritas pengembangan MVP**

Wajib

Checklist ruang lingkup



**0/11**

Login dan autentikasi tiga role

Dashboard admin, owner, penghuni

CRUD kamar

CRUD penghuni

Pembuatan akun penghuni dan owner

Pembuatan tagihan bulanan

Pengelolaan transfer dan QRIS statis

Penghuni melihat dan mengonfirmasi pembayaran

Verifikasi pembayaran oleh admin

Riwayat pembayaran

Dashboard monitoring owner

**Fitur yang tidak masuk MVP:**

- Payment gateway otomatis.
- QRIS dinamis.
- Pendaftaran penghuni online.
- Booking kamar.
- Aplikasi mobile native.
- Notifikasi WhatsApp otomatis.
- Pengelolaan pengeluaran kos.
- Pembayaran cicilan atau parsial.

# **11. Kriteria Keberhasilan Sistem**

Sistem dinyatakan memenuhi kebutuhan apabila:

1. Admin berhasil mendaftarkan penghuni dan membuat akun.
2. Admin berhasil mengelola ketersediaan kamar.
3. Admin berhasil membuat tagihan bulanan.
4. Penghuni berhasil login dan melihat tagihan miliknya.
5. Penghuni berhasil melihat rekening atau gambar QRIS.
6. Penghuni berhasil mengirim bukti pembayaran.
7. Admin berhasil menyetujui atau menolak pembayaran.
8. Status tagihan berubah menjadi lunas setelah pembayaran valid disetujui.
9. Owner berhasil melihat statistik dan laporan keuangan.
10. Setiap role hanya dapat mengakses fitur sesuai hak aksesnya.

# **12. Rekomendasi Tahapan Pembangunan**

Urutan pengerjaan yang disarankan:

1. **Tahap 1 – Fondasi sistem**

   Database, autentikasi, role admin/owner/penghuni, dan middleware hak akses.
2. **Tahap 2 – Manajemen operasional**

   CRUD kamar, data penghuni, dan pembuatan akun.
3. **Tahap 3 – Sistem tagihan**

   Pembuatan tagihan bulanan, periode tagihan, dan status tagihan.
4. **Tahap 4 – Sistem pembayaran**

   Transfer, upload QRIS, bukti pembayaran, dan verifikasi admin.
5. **Tahap 5 – Dashboard dan monitoring**

   Dashboard owner, laporan pendapatan, dan riwayat transaksi.
6. **Tahap 6 – Pengujian**

   Pengujian alur nyata dari pendaftaran penghuni sampai tagihan dinyatakan lunas.

## **Kesimpulan**

Sistem ini dirancang dengan konsep **admin sebagai pengelola operasional, owner sebagai pemantau bisnis, dan penghuni sebagai pengguna layanan kos**.



Alur bisnis utamanya:

**1. Penghuni datang dan mendaftar ke kos**

**2. Admin input data, pilih kamar, dan buat akun**

**3. Admin membuat tagihan bulanan**

**4. Penghuni melihat tagihan dan membayar**

**5. Admin memverifikasi pembayaran**

Selesai

**6. Tagihan lunas dan owner dapat memonitor pendapatan**

PRD ini dapat dijadikan acuan utama sebelum masuk ke tahap pembuatan database migration, backend, API, dan desain antarmuka aplikasi.



buatkan PRD-sistem.md nya