import Link from "next/link";

const Footer = () => {
    return (
        <footer className="mt-20 border-t py-12 border-neutral-800 text-neutral-300">

            {/* Wrapper căn giữa và giãn nhẹ */}
            <div className="w-full flex justify-center">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
                        gap-14 max-w-7xl w-full px-6">

                    {/* BRAND */}
                    <div className="text-center lg:text-left">
                        <h2 className="text-2xl font-semibold text-white">NihonGo AI</h2>
                        <p className="mt-4 text-neutral-500 leading-relaxed max-w-xs mx-auto lg:mx-0">
                            Nền tảng học tiếng Nhật thông minh với lộ trình cá nhân hóa,
                            được gợi ý bởi AI. Học nhanh hơn – nhớ lâu hơn – tự tin giao tiếp.
                        </p>
                    </div>

                    {/* COURSES */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-white text-center lg:text-left">
                            Khóa học
                        </h3>
                        <ul className="space-y-2 text-center lg:text-left">
                            <li><Link href="#courses" className="hover:text-white">Lộ trình N5 → N3</Link></li>
                            <li><Link href="#courses" className="hover:text-white">Giao tiếp cho người mới bắt đầu</Link></li>
                            <li><Link href="#courses" className="hover:text-white">Luyện thi JLPT</Link></li>
                            <li><Link href="#courses" className="hover:text-white">Kanji Mastery</Link></li>
                        </ul>
                    </div>

                    {/* PLATFORM */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-white text-center lg:text-left">
                            Nền tảng
                        </h3>
                        <ul className="space-y-2 text-center lg:text-left">
                            <li><Link href="#services" className="hover:text-white">Tính năng AI Sensei</Link></li>
                            <li><Link href="#workflow" className="hover:text-white">Cách hệ thống hoạt động</Link></li>
                            <li><Link href="#pricing" className="hover:text-white">Bảng giá</Link></li>
                            <li><Link href="#reviews" className="hover:text-white">Đánh giá học viên</Link></li>
                        </ul>
                    </div>

                    {/* COMMUNITY */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-white text-center lg:text-left">
                            Cộng đồng
                        </h3>
                        <ul className="space-y-2 text-center lg:text-left">
                            <li><a href="#" className="hover:text-white">Nhóm học JLPT</a></li>
                            <li><a href="#" className="hover:text-white">Blog học tiếng Nhật</a></li>
                            <li><a href="#" className="hover:text-white">FAQ – câu hỏi thường gặp</a></li>
                            <li><a href="#" className="hover:text-white">Hỗ trợ & Liên hệ</a></li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* COPYRIGHT */}
            <div className="text-center mt-14 text-neutral-600 text-sm">
                © {new Date().getFullYear()} NihonGo AI — Nền tảng học tiếng Nhật với trí tuệ nhân tạo.
            </div>
        </footer>

    );
};

export default Footer;
