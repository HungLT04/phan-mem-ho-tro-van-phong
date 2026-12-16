(() => {
  const FALLBACK_MANIFEST = {
    version: "1.1.3",
    pub_date: "2026-12-15T16:38:36Z",
    url: "https://github.com/HungLT04/phan-mem-ho-tro-van-phong/releases/download/v1.1.3/PhanMemHoTroVanPhong_ThuongMai_1.1.3_x64-setup.exe",
    sha256: "8543d8b12c83fcb77a6960a44e4af27c6b61bfe8c0fd18cf17f03f43d22b65e3",
    size_mb: "~215 MB",
    notes:
      "Phiên bản 1.1.3:\n" +
      "- Bổ sung phân hệ Trợ lý AI: Tham mưu soạn thảo văn bản chuẩn NĐ 30 & Đảng HD 05, Tóm tắt & Giải thích ý kiến chỉ đạo kèm trích xuất đầu việc, và Thẩm định & Duyệt văn bản tự động bôi sáng + gắn Note vào file Word.\n" +
      "- Bổ sung OCR AI Online trong Công cụ PDF (đọc nhanh bản scan, xuất Word sát thể thức gốc) và hỗ trợ cấu hình nhiều API Key dự phòng.\n" +
      "- Cho phép chọn chế độ cài đặt Internet (đầy đủ AI & tự động cập nhật) hoặc Ngoại tuyến Offline (bảo mật mạng nội bộ, khóa hoàn toàn AI & kết nối mạng).\n" +
      "- Bổ sung hộp thoại Quản lý & Xóa Comment (tự động gỡ màu bôi vàng) trong Add-in Word, nâng cấp chuẩn hóa NĐ 30/HD 05 và Trộn thư có xem trước.\n" +
      "- Bổ sung Popup xem chi tiết danh sách công việc KPI, nâng cấp quét/dán ảnh QR, đồng bộ giao diện toàn phần mềm."
  };

  const GALLERY_ITEMS = [
    {
      id: "trang-chu",
      label: "Trang chủ",
      src: "images/trang-chu.webp",
      title: "Màn hình Trang chủ — Lối tắt nhanh toàn bộ công cụ",
      desc: "Bố cục trực quan phân nhóm rõ ràng: Trợ lý AI, Word, PDF, Excel, Quản lý công việc, Tiện ích và Tìm kiếm toàn văn."
    },
    {
      id: "cong-cu-word",
      label: "Công cụ Word",
      src: "images/cong-cu-word.webp",
      title: "Công cụ Word & Cấu hình Add-in chuẩn NĐ 30 / Đảng HD 05",
      desc: "Cài đặt Ribbon Word 1 chạm, thiết lập sẵn Quốc hiệu, Tiêu ngữ, Nơi nhận, tạo 9 mẫu văn bản chuẩn và đối chiếu 2 file Word."
    },
    {
      id: "tro-ly-ai",
      label: "Trợ lý AI",
      src: "images/tro-ly-ai.webp",
      title: "Trợ lý AI — Tham mưu dự thảo, Tóm tắt chỉ đạo & Thẩm định văn bản",
      desc: "Đọc trực tiếp công văn PDF/Word, tự nhận diện cơ quan ban hành theo NĐ 30 / HD 05, chấm điểm lỗi và gắn Note duyệt trực tiếp vào file Word."
    },
    {
      id: "cong-cu-pdf",
      label: "Công cụ PDF",
      src: "images/cong-cu-pdf.webp",
      title: "Công cụ PDF chuyên sâu — Chỉnh sửa, Đóng dấu & OCR AI Online",
      desc: "Sửa chữ tại chỗ, chèn chữ ký/con dấu, đóng dấu phát hành hàng loạt, ghép/tách/nén/đặt mật khẩu và OCR bản scan sang Word chuẩn thể thức."
    },
    {
      id: "cong-cu-excel",
      label: "Công cụ Excel",
      src: "images/cong-cu-excel.webp",
      title: "Công cụ Excel & Add-in (.XLAM) — 6 hàm đọc số và xử lý dữ liệu",
      desc: "Tích hợp hàm =DOC_VND, =DOC_NGAY, tách/gộp họ tên, chuẩn hóa CCCD/SĐT, dọn rác bảng tính, lọc trùng và đối soát 2 file Excel."
    },
    {
      id: "quan-ly-cong-viec",
      label: "Quản lý công việc",
      src: "images/quan-ly-cong-viec.webp",
      title: "Quản lý công việc, Lịch Âm–Dương Việt Nam & 3 Widget Desktop",
      desc: "Nhắc lịch báo cáo đa chu kỳ (tuần/tháng/quý/năm), theo dõi KPI xuất Excel/Word, kèm Widget Công việc, Widget Ghi chú rời và Bể cá thư giãn."
    },
    {
      id: "tien-ich-van-phong",
      label: "Tiện ích văn phòng",
      src: "images/tien-ich-van-phong.webp",
      title: "Tiện ích đa năng — Đổi tên hàng loạt, QR, Ảnh Scan & Mã hóa .enc",
      desc: "6 nhóm tiện ích thiết yếu: đổi tên & so sánh thư mục, làm nét ảnh scan, tạo/quét mã QR hàng loạt, tính ngày làm việc, mã hóa tệp và chuyển mã font."
    },
    {
      id: "tim-kiem-toan-van",
      label: "Tìm kiếm toàn văn",
      src: "images/tim-kiem-toan-van.webp",
      title: "Tìm kiếm toàn văn siêu tốc trên máy tính (Lõi Tantivy)",
      desc: "Quét trực tiếp nội dung bên trong Word, Excel, PDF và hiển thị trích đoạn khớp từ khóa ngay lập tức, không cần nhớ tên tệp."
    }
  ];

  const GITHUB_REPO = "HungLT04/phan-mem-ho-tro-van-phong";
  const YOUTUBE_VIDEO_ID = "WlJIF9uPVGE";
  const DL_CACHE_KEY = "htvp_dl_stats_v1";
  const DL_CACHE_TTL_MS = 10 * 60 * 1000; // 10 phút

  let currentSha256 = FALLBACK_MANIFEST.sha256;
  let downloadCountOffset = 2000;

  function formatDateVi(isoStr) {
    if (!isoStr) return "";
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return "";
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yyyy = d.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(successMsg);
    } catch {
      showToast("Không thể sao chép tự động, vui lòng bôi đen để chép.");
    }
  }

  function applyManifest(data) {
    const version = data.version || FALLBACK_MANIFEST.version;
    const dlUrl = (data.commercial && data.commercial.url) || data.url || FALLBACK_MANIFEST.url;
    const sha256 = (data.commercial && data.commercial.sha256) || data.sha256 || FALLBACK_MANIFEST.sha256;
    const dateStr = formatDateVi(data.pub_date) || "15/12/2026";
    const sizeLabel = data.size_mb || FALLBACK_MANIFEST.size_mb;
    const notes = data.notes || FALLBACK_MANIFEST.notes;
    if (typeof data.download_count_offset === "number" && data.download_count_offset >= 0) {
      downloadCountOffset = data.download_count_offset;
    }

    currentSha256 = sha256;

    // Update all download links
    document.querySelectorAll(".js-dl").forEach((a) => {
      a.setAttribute("href", dlUrl);
    });

    // Update filename in install step
    const fileName = dlUrl.split("/").pop() || `PhanMemHoTroVanPhong_ThuongMai_${version}_x64-setup.exe`;
    const fileEl = document.getElementById("setupFileName");
    if (fileEl) fileEl.textContent = fileName;

    // Update metadata line
    const metaEl = document.getElementById("meta");
    if (metaEl) {
      metaEl.textContent = `Phiên bản ${version} · Cập nhật ${dateStr} · ${sizeLabel} · Windows 10 / 11 (64-bit)`;
    }

    // Update SHA-256 display
    const shaEl = document.getElementById("shaValue");
    if (shaEl) shaEl.textContent = sha256;

    // Update changelog heading & list
    const clVer = document.getElementById("changelogVersion");
    if (clVer) clVer.textContent = version;

    const clList = document.getElementById("changelogList");
    if (clList && notes) {
      const lines = notes
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line.startsWith("-"))
        .map((line) => line.replace(/^-\s*/, ""));

      if (lines.length > 0) {
        clList.innerHTML = "";
        lines.forEach((item) => {
          const li = document.createElement("li");
          li.textContent = item;
          clList.appendChild(li);
        });
      }
    }
  }

  function renderDownloadCount(count) {
    const statEl = document.getElementById("dlStat");
    const countEl = document.getElementById("dlCount");
    if (!statEl || !countEl || typeof count !== "number" || Number.isNaN(count)) return;
    const total = count + downloadCountOffset;
    countEl.textContent = total.toLocaleString("vi-VN");
    statEl.hidden = false;
  }

  async function loadDownloadCount() {
    // Đọc cache tạm 10 phút để tránh giới hạn rate-limit của GitHub API khi F5 liên tục
    try {
      const cachedRaw = localStorage.getItem(DL_CACHE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (cached && typeof cached.count === "number" && Date.now() - cached.ts < DL_CACHE_TTL_MS) {
          renderDownloadCount(cached.count);
          return;
        }
      }
    } catch {
      // Bỏ qua nếu trình duyệt chặn localStorage
    }

    try {
      const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases?per_page=100`, {
        headers: { Accept: "application/vnd.github+json" }
      });
      if (!res.ok) return;
      const releases = await res.json();
      if (!Array.isArray(releases)) return;

      let totalExeDownloads = 0;
      releases.forEach((rel) => {
        if (!Array.isArray(rel.assets)) return;
        rel.assets.forEach((asset) => {
          const name = (asset.name || "").toLowerCase();
          if (name.endsWith(".exe") && !name.includes("noibo")) {
            totalExeDownloads += Number(asset.download_count) || 0;
          }
        });
      });

      renderDownloadCount(totalExeDownloads);
      try {
        localStorage.setItem(DL_CACHE_KEY, JSON.stringify({ count: totalExeDownloads, ts: Date.now() }));
      } catch {
        // ignore
      }
    } catch {
      // Giữ ẩn nếu máy đang ngoại tuyến hoặc lỗi mạng
    }
  }

  async function loadManifest() {
    applyManifest(FALLBACK_MANIFEST);
    try {
      const res = await fetch(`./latest.json?t=${Date.now()}`, { cache: "no-store" });
      if (!res.ok) return;
      const json = await res.json();
      if (json && json.version) {
        applyManifest(json);
      }
    } catch {
      // Giữ nguyên dữ liệu fallback khi mở file:// cục bộ hoặc lỗi mạng tạm thời
    }
  }

  // Gallery tabs
  function initGallery() {
    const tabsEl = document.getElementById("tabs");
    const imgEl = document.getElementById("galImg");
    const titleEl = document.getElementById("galTitle");
    const descEl = document.getElementById("galDesc");
    if (!tabsEl || !imgEl) return;

    function selectItem(item) {
      imgEl.src = item.src;
      imgEl.alt = item.title;
      if (titleEl) titleEl.textContent = item.title;
      if (descEl) descEl.textContent = item.desc;
      tabsEl.querySelectorAll(".tab-btn").forEach((btn) => {
        btn.setAttribute("aria-selected", btn.dataset.id === item.id ? "true" : "false");
      });
    }

    GALLERY_ITEMS.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tab-btn";
      btn.role = "tab";
      btn.dataset.id = item.id;
      btn.textContent = item.label;
      btn.setAttribute("aria-selected", idx === 0 ? "true" : "false");
      btn.addEventListener("click", () => selectItem(item));
      tabsEl.appendChild(btn);
    });

    selectItem(GALLERY_ITEMS[0]);
  }

  // Modals (Buy Key + Lightbox + Video)
  function buildYoutubeIframe(videoId) {
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
    iframe.title = "Hướng dẫn sử dụng Phần mềm hỗ trợ văn phòng v1.1.3";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;
    return iframe;
  }

  function initVideo() {
    const thumb = document.getElementById("inlineVideoThumb");
    if (thumb) {
      const fallbackUrl = `https://i.ytimg.com/vi/${YOUTUBE_VIDEO_ID}/hqdefault.jpg`;
      const ensureCrispThumb = () => {
        if (thumb.naturalWidth > 0 && thumb.naturalWidth <= 120 && thumb.src !== fallbackUrl) {
          thumb.src = fallbackUrl;
        }
      };
      thumb.addEventListener("error", () => {
        if (thumb.src !== fallbackUrl) thumb.src = fallbackUrl;
      });
      thumb.addEventListener("load", ensureCrispThumb);
      if (thumb.complete) ensureCrispThumb();
    }

    const stage = document.getElementById("inlineVideoStage");
    const playBtn = document.getElementById("inlineVideoPlayBtn");
    if (stage && playBtn) {
      playBtn.addEventListener("click", () => {
        const vid = stage.dataset.videoId || YOUTUBE_VIDEO_ID;
        stage.innerHTML = "";
        stage.appendChild(buildYoutubeIframe(vid));
      });
    }
  }

  function initModals() {
    const buyModal = document.getElementById("buyModal");
    const lightboxModal = document.getElementById("lightboxModal");
    const videoModal = document.getElementById("videoModal");
    const videoModalFrame = document.getElementById("videoModalFrame");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxTitle = document.getElementById("lightboxTitle");

    function openModal(el) {
      if (!el) return;
      el.classList.add("open");
      document.body.style.overflow = "hidden";
    }

    function closeModal(el) {
      if (!el) return;
      el.classList.remove("open");
      if (el === videoModal && videoModalFrame) {
        videoModalFrame.innerHTML = "";
      }
      if (!document.querySelector(".modal-backdrop.open")) {
        document.body.style.overflow = "";
      }
    }

    document.querySelectorAll(".js-open-buy").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        openModal(buyModal);
      });
    });

    document.querySelectorAll(".js-open-video").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (videoModalFrame) {
          videoModalFrame.innerHTML = "";
          videoModalFrame.appendChild(buildYoutubeIframe(YOUTUBE_VIDEO_ID));
        }
        openModal(videoModal);
      });
    });

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeModal(btn.closest(".modal-backdrop"));
      });
    });

    [buyModal, lightboxModal, videoModal].forEach((modal) => {
      if (!modal) return;
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal(modal);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal(buyModal);
        closeModal(lightboxModal);
        closeModal(videoModal);
      }
    });

    // Zoomable screenshots
    const openHeroLightbox = () => {
      if (lightboxImg) lightboxImg.src = "images/trang-chu.webp";
      if (lightboxTitle) lightboxTitle.textContent = "Giao diện chính — Phần Mềm Hỗ Trợ Văn Phòng";
      openModal(lightboxModal);
    };

    const openGalLightbox = () => {
      const curImg = document.getElementById("galImg");
      const curTitle = document.getElementById("galTitle");
      if (curImg && lightboxImg) lightboxImg.src = curImg.src;
      if (curTitle && lightboxTitle) lightboxTitle.textContent = curTitle.textContent;
      openModal(lightboxModal);
    };

    const heroShot = document.getElementById("heroShot");
    if (heroShot) {
      heroShot.addEventListener("click", openHeroLightbox);
      heroShot.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHeroLightbox();
        }
      });
    }

    const galWrap = document.getElementById("galImgWrap");
    if (galWrap) {
      galWrap.addEventListener("click", openGalLightbox);
      galWrap.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openGalLightbox();
        }
      });
    }

    // Copy buttons
    const copyShaBtn = document.getElementById("copyShaBtn");
    if (copyShaBtn) {
      copyShaBtn.addEventListener("click", () => {
        copyText(currentSha256, "Đã sao chép mã SHA-256!");
      });
    }

    const copyPhoneBtn = document.getElementById("copyPhoneBtn");
    if (copyPhoneBtn) {
      copyPhoneBtn.addEventListener("click", () => {
        copyText("0346580833", "Đã sao chép số Zalo: 0346580833");
      });
    }

    const copyTemplateBtn = document.getElementById("copyTemplateBtn");
    if (copyTemplateBtn) {
      copyTemplateBtn.addEventListener("click", () => {
        const sample =
          "Chào anh Hùng, mình muốn mua Key bản quyền Phần Mềm Hỗ Trợ Văn Phòng (199.000đ). Mã máy của mình là: [dán mã máy tại đây]";
        copyText(sample, "Đã sao chép tin nhắn mẫu — dán vào Zalo để gửi!");
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    loadManifest().finally(() => {
      loadDownloadCount();
    });
    initGallery();
    initVideo();
    initModals();
  });
})();
