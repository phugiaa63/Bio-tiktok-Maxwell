/**
 * ============================================================================
 * CONFIGURATION - DỄ DÀNG THAY ĐỔI CÁC LIÊN KẾT TẠI ĐÂY
 * ============================================================================
 */
const CONFIG = {
    // Thông tin liên hệ
    contact: {
        phone: "0868490731", // Thay bằng số điện thoại Zalo của bạn (chỉ nhập số, không cách, ví dụ: 0901234567)
        telegramUsername: "vinc1314", // Username Telegram (không kèm chữ @)
        tiktokUsername: "maxwell.webspace" // Username TikTok
    },
    // Affiliate Links
    affiliate: {
        hygen: {
            url: "https://www.heygen.com/?sid=rewardful&utm_content=creator&utm_medium=affiliate&via=maxwell1623" // Đường dẫn link affiliate HeyGen của bạn
        },
        bybit: {
            url: "https://partner.bybit.com/b/152850", // Đường dẫn đăng ký Bybit của bạn
            code: "152850" // Mã giới thiệu
        },
        rork: {
            url: "https://rork.com/?ref=legend" // Đường dẫn affiliate Rork của bạn
        },
        tiktokShop: {
            url: "https://www.tiktok.com/@maxwell.webspace/showcase" // Đường dẫn giỏ hàng TikTok Shop của bạn
        }
    }
};

/**
 * ============================================================================
 * INITIALIZATION & LINK BINDING
 * ============================================================================
 */
document.addEventListener("DOMContentLoaded", () => {
    // 1. Áp dụng các liên kết cấu hình vào giao diện
    applyConfigLinks();

    // 2. Thiết lập bộ bắt sự kiện sao chép mã (Copy)
    initCopyButtons();

    // 3. Quản lý Modal Đăng Ký Tư Vấn
    initBookingModal();

    // 4. Xử lý chia sẻ trang
    initShareButton();

    // 5. Hiệu ứng xuất hiện so le (Staggered Entrance Animation)
    initEntranceAnimations();
});

/**
 * Cập nhật động các URL từ CONFIG vào thẻ HTML tương ứng
 */
function applyConfigLinks() {
    // Cập nhật Zalo links
    const zaloUrl = `https://zalo.me/${CONFIG.contact.phone}`;
    const zaloLink = document.getElementById("zalo-link");
    const zaloModalBtn = document.getElementById("zalo-modal-btn");
    
    if (zaloLink) zaloLink.href = zaloUrl;
    if (zaloModalBtn) zaloModalBtn.href = zaloUrl;

    // Cập nhật Telegram links
    const telegramUrl = `https://t.me/${CONFIG.contact.telegramUsername}`;
    const telegramLinks = document.querySelectorAll(`a[href*="t.me/"]`);
    telegramLinks.forEach(link => {
        link.href = telegramUrl;
    });

    // Cập nhật TikTok link
    const tiktokUrl = `https://www.tiktok.com/@${CONFIG.contact.tiktokUsername}`;
    const tiktokLinks = document.querySelectorAll(`a[href*="tiktok.com/"]`);
    tiktokLinks.forEach(link => {
        link.href = tiktokUrl;
    });

    // Cập nhật Affiliate Links
    const hygenLink = document.getElementById("hygen-link");
    if (hygenLink) hygenLink.href = CONFIG.affiliate.hygen.url;

    const bybitLink = document.getElementById("bybit-link");
    if (bybitLink) bybitLink.href = CONFIG.affiliate.bybit.url;

    const rorkLink = document.getElementById("rork-link");
    if (rorkLink) rorkLink.href = CONFIG.affiliate.rork.url;

    const tiktokShopLink = document.getElementById("tiktok-shop-link");
    if (tiktokShopLink) tiktokShopLink.href = CONFIG.affiliate.tiktokShop.url;

    // Cập nhật text hiển thị mã giới thiệu trên nút
    const copyButtons = document.querySelectorAll(".btn-copy");
    copyButtons.forEach(btn => {
        const parentCard = btn.closest(".affiliate-card");
        if (parentCard) {
            const key = parentCard.dataset.link;
            if (CONFIG.affiliate[key] && CONFIG.affiliate[key].code) {
                btn.dataset.copy = CONFIG.affiliate[key].code;
                const textSpan = btn.querySelector(".btn-text");
                if (textSpan) {
                    if (key === "bybit") {
                        textSpan.textContent = `Mã: ${CONFIG.affiliate[key].code}`;
                    } else {
                        textSpan.textContent = `Code: ${CONFIG.affiliate[key].code}`;
                    }
                }
            }
        }
    });
}

/**
 * Xử lý sự kiện khi nhấn nút Copy
 */
function initCopyButtons() {
    const copyButtons = document.querySelectorAll(".btn-copy");
    
    copyButtons.forEach(button => {
        button.addEventListener("click", () => {
            const textToCopy = button.dataset.copy;
            if (!textToCopy) return;

            copyToClipboard(textToCopy)
                .then(() => {
                    // Hiển thị trạng thái thành công trên nút trong 2 giây
                    const textSpan = button.querySelector(".btn-text");
                    const originalText = textSpan.textContent;
                    
                    textSpan.textContent = "Đã copy!";
                    button.style.borderColor = "var(--color-emerald)";
                    button.style.color = "var(--color-emerald)";
                    
                    showToast(`Đã sao chép: "${textToCopy}"`);

                    setTimeout(() => {
                        textSpan.textContent = originalText;
                        button.style.borderColor = "";
                        button.style.color = "";
                    }, 2000);
                })
                .catch(err => {
                    console.error("Lỗi khi sao chép: ", err);
                    showToast("Không thể sao chép tự động!");
                });
        });
    });
}

/**
 * Quản lý đóng mở và submit Form tư vấn trên Modal
 */
function initBookingModal() {
    const modal = document.getElementById("booking-modal");
    const openBtn = document.getElementById("btn-open-booking");
    const closeBtn = document.getElementById("btn-close-modal");
    const form = document.getElementById("booking-form");

    if (!modal || !openBtn || !closeBtn || !form) return;

    // Mở modal
    openBtn.addEventListener("click", () => {
        modal.classList.add("active");
        document.body.style.overflow = "hidden"; // Chặn cuộn trang chính
    });

    // Đóng modal qua nút X
    closeBtn.addEventListener("click", () => {
        modal.classList.remove("active");
        document.body.style.overflow = "";
    });

    // Đóng modal khi click ra ngoài thẻ modal-card
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.remove("active");
            document.body.style.overflow = "";
        }
    });

    // Xử lý gửi Form
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("contact-name").value.trim();
        const phone = document.getElementById("contact-phone").value.trim();
        const webTypeSelect = document.getElementById("web-type");
        const webTypeText = webTypeSelect.options[webTypeSelect.selectedIndex].text;
        const desc = document.getElementById("contact-desc").value.trim();

        // 1. Tạo nội dung tin nhắn gửi qua Zalo/Telegram
        const baseMessage = `Xin chào Maxwell Dev! Tôi muốn đăng ký tư vấn làm web:
- Họ tên: ${name}
- SĐT/Zalo: ${phone}
- Loại web mong muốn: ${webTypeText}
${desc ? `- Chi tiết ý tưởng: ${desc}` : ''}`;

        // Mã hóa nội dung tin nhắn để đưa lên URL
        const encodedMessage = encodeURIComponent(baseMessage);

        // Đóng modal
        modal.classList.remove("active");
        document.body.style.overflow = "";
        form.reset();

        // Show Toast chúc mừng
        showToast("Đang chuẩn bị gửi yêu cầu qua Zalo...");

        // Chuyển hướng tới Zalo chat trực tiếp kèm theo tin nhắn soạn sẵn
        // Lưu ý: Zalo hiện tại không hỗ trợ trực tiếp tham số truyền tin nhắn vào link zalo.me/phone. 
        // Tuy nhiên, ta sẽ mở chat Zalo và tự động copy tin nhắn vào clipboard để người dùng dán vào chat, 
        // hoặc chuyển hướng trực tiếp để kết nối.
        copyToClipboard(baseMessage).then(() => {
            showToast("Đã copy tin nhắn yêu cầu! Hãy dán vào khung chat.");
            setTimeout(() => {
                window.open(`https://zalo.me/${CONFIG.contact.phone}`, "_blank");
            }, 1000);
        }).catch(() => {
            window.open(`https://zalo.me/${CONFIG.contact.phone}`, "_blank");
        });
    });
}

/**
 * Xử lý chia sẻ link Bio của trang
 */
function initShareButton() {
    const shareBtn = document.getElementById("btn-share");
    if (!shareBtn) return;

    shareBtn.addEventListener("click", () => {
        if (navigator.share) {
            navigator.share({
                title: 'Maxwell Dev | TikTok Bio & Website Service',
                text: 'Xem thông tin dịch vụ thiết kế Website và các liên kết hữu ích của Maxwell Dev.',
                url: window.location.href,
            })
            .then(() => console.log('Chia sẻ thành công'))
            .catch((error) => console.log('Lỗi chia sẻ:', error));
        } else {
            // Hỗ trợ fallback copy link
            copyToClipboard(window.location.href)
                .then(() => {
                    showToast("Đã copy link trang Bio vào bộ nhớ tạm!");
                });
        }
    });
}

/**
 * Hiệu ứng so le khi tải trang (Staggered Fade-in/Slide-up)
 */
function initEntranceAnimations() {
    // Xuất hiện profile card đầu tiên (ở phía trên cùng màn hình)
    const profile = document.querySelector(".profile-card");
    if (profile) {
        profile.style.opacity = "0";
        profile.style.transform = "translateY(15px)";
        profile.style.transition = "opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)";
        setTimeout(() => {
            profile.style.opacity = "1";
            profile.style.transform = "translateY(0)";
        }, 100);
    }

    // Cấu hình Intersection Observer để trượt và hiển thị khi cuộn trang
    const observerOptions = {
        root: null,
        rootMargin: "0px 0px -50px 0px", // Kích hoạt sớm hơn 50px trước khi phần tử chạm viền màn hình
        threshold: 0.05 // 5% phần tử xuất hiện là kích hoạt
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Tạo độ trễ so le (stagger) nếu có nhiều phần tử xuất hiện cùng lúc
                setTimeout(() => {
                    entry.target.classList.add("visible");
                }, 100 * index);
                
                // Ngừng quan sát sau khi đã hiển thị
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const scrollElements = document.querySelectorAll(".animate-on-scroll");
    scrollElements.forEach(el => observer.observe(el));
}

/**
 * Helper: Sao chép nội dung vào Clipboard
 */
function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text);
    } else {
        // Fallback cho trình duyệt cũ hoặc môi trường http
        let textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        return new Promise((res, rej) => {
            document.execCommand('copy') ? res() : rej();
            textArea.remove();
        });
    }
}

/**
 * Helper: Hiển thị thông báo Toast nhanh
 */
function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}
