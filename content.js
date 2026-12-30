/* Đối chiếu phụ đề 37 video; không phân phối transcript. */
const CHAPTERS = [
  {
    "title": "Giới thiệu",
    "en": "Introduction",
    "intro": "Từ một thay đổi mã nguồn đến một ứng dụng đang phục vụ người dùng có nhiều bước hơn việc chạy một lệnh. Phần mở đầu giúp bạn nhìn được toàn bộ hành trình và chuẩn bị cách học bằng thực hành.",
    "goals": [
      "Xác định mục tiêu và sản phẩm đầu ra của việc học.",
      "Tổ chức một môi trường lab và nhật ký thực hành.",
      "Phân biệt ghi chú độc lập này với nội dung video khóa học."
    ],
    "lessons": [
      {
        "ref": "0",
        "title": "Những lưu ý giúp bạn thành công trong DevOps (video quan trọng nhất)",
        "text": "Bài mở đầu tập trung vào tư duy học và lựa chọn công cụ theo nhu cầu doanh nghiệp. Tác giả khuyên hiểu lý do triển khai, thực hành lại và học các phần theo trình tự thay vì chỉ sao chép lệnh.",
        "points": [
          "Tư duy giúp giải thích vì sao dùng một công cụ; bài này định hướng trước khi đi vào kỹ thuật.",
          "Cân nhắc nguồn lực và khả năng người khác tiếp quản, bảo trì giải pháp.",
          "Tài nguyên được đề xuất trong video: máy 16 GB RAM, khoảng 80 GB disk trống; có nhắc phương án cho máy 8 GB."
        ],
        "code": "# Trên Ubuntu lab, tạo nơi lưu ghi chú\nmkdir -p ~/devops-lab/{notes,projects,artifacts}\nprintf 'Mục tiêu: triển khai ứng dụng có CI/CD và giám sát\\n' > ~/devops-lab/notes/goals.txt\ncat ~/devops-lab/notes/goals.txt",
        "exercise": "Viết một mục tiêu có thể kiểm tra, ví dụ triển khai trang tĩnh bằng Nginx, tự động cập nhật sau commit và phát hiện khi dịch vụ ngừng chạy. Ghi rõ máy nào là máy cá nhân, máy nào là Ubuntu lab.",
        "verify": "Có mục tiêu, sơ đồ máy và cách kiểm tra thành công. Khi một bước lỗi, bạn mô tả được đang lỗi ở build, deploy hay runtime.",
        "warning": "Các bài Linux dành cho Ubuntu lab. Không chạy lệnh quản trị theo thói quen trên máy cá nhân hoặc hệ thống công việc. Sổ tay không chứa video hay đáp án quiz của DEVOPSEDU.",
        "source": "https://devopsedu.vn/courses/devops-for-freshers/",
        "quiz": {
          "question": "Một bài lab được coi là hoàn thành khi nào?",
          "options": [
            "Đã chạy hết lệnh mẫu.",
            "Đạt mục tiêu và có bằng chứng kiểm tra kết quả.",
            "Không có dòng chữ màu đỏ trong terminal."
          ],
          "correct": 1,
          "explanation": "Thành công của một lệnh chưa chứng minh ứng dụng hoạt động đúng; cần kiểm tra đầu ra và hành vi thực tế."
        },
        "id": 1,
        "chapter": 1,
        "timeline": [
          {
            "time": "3:14",
            "seconds": 194,
            "text": "Tư duy giúp giải thích vì sao dùng một công cụ; bài này định hướng trước khi đi vào kỹ thuật."
          },
          {
            "time": "7:30",
            "seconds": 450,
            "text": "Cân nhắc nguồn lực và khả năng người khác tiếp quản, bảo trì giải pháp."
          },
          {
            "time": "8:57",
            "seconds": 537,
            "text": "Tài nguyên được đề xuất trong video: máy 16 GB RAM, khoảng 80 GB disk trống; có nhắc phương án cho máy 8 GB."
          },
          {
            "time": "9:55",
            "seconds": 595,
            "text": "Lộ trình nối Linux, Git, Docker, CI/CD, Jenkins và Monitoring; các phần bổ trợ nhau."
          },
          {
            "time": "12:30",
            "seconds": 750,
            "text": "Web của tác giả đặt video cạnh lệnh/tài liệu; nên triển khai từng bước rồi làm lại để hiểu."
          }
        ],
        "videoId": "3lt5qnIdebY",
        "videoUrl": "https://www.youtube.com/watch?v=3lt5qnIdebY",
        "captionLanguage": "vi",
        "duration": "13:49",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video."
      }
    ],
    "id": 1
  },
  {
    "title": "Linux",
    "en": "Linux Foundations",
    "intro": "Làm quen máy chủ, terminal, quyền truy cập và dịch vụ. Sau phần này bạn sẽ biết tìm cấu hình, đọc log và đưa một ứng dụng lên server bằng quy trình có thể kiểm tra.",
    "goals": [
      "Sử dụng terminal và quyền filesystem có chủ đích.",
      "Phân biệt NAT, bridge và các lớp kết nối tới dịch vụ.",
      "Triển khai frontend/backend và theo dõi tiến trình."
    ],
    "lessons": [
      {
        "ref": "1",
        "title": "Tại sao sử dụng Linux?",
        "text": "Tác giả giải thích lý do dùng Linux để triển khai dự án, qua sáu nhóm ưu điểm. Đây là bài lý thuyết lựa chọn nền tảng, chưa phải bài thao tác terminal.",
        "points": [
          "Hiệu suất và chi phí: phân tích tài nguyên duy trì hệ điều hành so với tài nguyên chạy dự án.",
          "Bảo mật và ổn định: mã nguồn mở, cộng đồng xử lý vấn đề và quản lý truy cập.",
          "Khả năng kiểm soát, linh hoạt và nhiều bản phân phối để lựa chọn."
        ],
        "code": "cat /etc/os-release\nuname -m\nwhoami\npwd\nps -p $$ -o comm=",
        "exercise": "Ghi lại phiên bản hệ điều hành, kiến trúc CPU, user và shell của Ubuntu lab. Đối chiếu với máy macOS nếu đang dùng Mac.",
        "verify": "Nhận ra Ubuntu x86_64 và Ubuntu ARM64 cần package/image tương ứng; phân biệt lệnh Linux với lệnh macOS.",
        "warning": "Có package manager không đồng nghĩa cùng lệnh trên mọi bản Linux; apt thuộc hệ Debian/Ubuntu.",
        "source": "https://documentation.ubuntu.com/server/",
        "quiz": {
          "question": "Một ứng dụng báo lỗi ghi file: cần kiểm tra điều gì trước?",
          "options": [
            "User chạy tiến trình và quyền đường dẫn.",
            "Đổi toàn bộ thư mục thành quyền 777.",
            "Cài lại hệ điều hành."
          ],
          "correct": 0,
          "explanation": "Quyền hiệu lực phụ thuộc danh tính tiến trình và quyền của file/các thư mục cha."
        },
        "id": 2,
        "chapter": 2,
        "timeline": [
          {
            "time": "1:01",
            "seconds": 61,
            "text": "Hiệu suất và chi phí: phân tích tài nguyên duy trì hệ điều hành so với tài nguyên chạy dự án."
          },
          {
            "time": "1:45",
            "seconds": 105,
            "text": "Bảo mật và ổn định: mã nguồn mở, cộng đồng xử lý vấn đề và quản lý truy cập."
          },
          {
            "time": "2:34",
            "seconds": 154,
            "text": "Khả năng kiểm soát, linh hoạt và nhiều bản phân phối để lựa chọn."
          },
          {
            "time": "3:04",
            "seconds": 184,
            "text": "Phát triển/cập nhật, tương thích nhiều nền tảng và cộng đồng chuyên môn lớn."
          }
        ],
        "videoId": "wOtdMYcH3Mk",
        "videoUrl": "https://www.youtube.com/watch?v=wOtdMYcH3Mk",
        "captionLanguage": "vi",
        "duration": "4:25",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video."
      },
      {
        "ref": "2",
        "title": "Cài đặt VMware Workstation",
        "text": "Video ngắn thao tác cài VMware Workstation trên Windows: chạy bộ cài, đi qua các bước, hoàn tất rồi mở ứng dụng. Chưa tạo Ubuntu trong bài này.",
        "points": [
          "Chuẩn bị môi trường máy ảo và chạy bộ cài trên Windows.",
          "Đi qua các màn hình cài đặt, kết thúc bằng Finish.",
          "Mở VMware; video có bước nhập license qua Help theo bối cảnh lúc quay."
        ],
        "code": "# Trên Ubuntu guest sau khi cài\nlscpu\nfree -h\ndf -h /\nlsblk",
        "exercise": "Lập bảng host/guest, CPU architecture, RAM, disk và mục đích từng VM. Chụp snapshot trước các bài cài dịch vụ lớn.",
        "verify": "Guest khởi động ổn định, đủ dung lượng, biết cách mở console khi SSH không vào được.",
        "warning": "Không chọn ISO x86_64 cho guest ARM chỉ vì cùng tên Ubuntu; kiểm tra hỗ trợ của hypervisor.",
        "source": "https://documentation.ubuntu.com/server/tutorial/installation/",
        "quiz": {
          "question": "Host và guest là gì?",
          "options": [
            "Hai user trong cùng Ubuntu.",
            "Máy chạy hypervisor và hệ điều hành bên trong máy ảo.",
            "Hai branch của Git."
          ],
          "correct": 1,
          "explanation": "Hypervisor cung cấp phần cứng ảo cho hệ điều hành guest chạy trên host."
        },
        "id": 3,
        "chapter": 2,
        "timeline": [
          {
            "time": "0:12",
            "seconds": 12,
            "text": "Chuẩn bị môi trường máy ảo và chạy bộ cài trên Windows."
          },
          {
            "time": "0:38",
            "seconds": 38,
            "text": "Đi qua các màn hình cài đặt, kết thúc bằng Finish."
          },
          {
            "time": "0:58",
            "seconds": 58,
            "text": "Mở VMware; video có bước nhập license qua Help theo bối cảnh lúc quay."
          }
        ],
        "videoId": "PaRftNgG2jY",
        "videoUrl": "https://www.youtube.com/watch?v=PaRftNgG2jY",
        "captionLanguage": "vi",
        "duration": "1:18",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Cài đặt VMware Workstation trên Windows",
        "labIntro": "Chuẩn bị bộ cài VMware Workstation cho Windows. Bài này kết thúc khi mở được ứng dụng, trước khi tạo máy Ubuntu.",
        "labRecap": {
          "question": "Làm sao cài VMware an toàn và kiểm tra ứng dụng hoạt động?",
          "answer": "Kiểm tra nguồn bộ cài và xác nhận bạn mở được cửa sổ chính sau khi hoàn tất."
        },
        "lab": [
          {
            "title": "Khởi chạy trình cài đặt",
            "check": "Trình cài đặt mở được và hiển thị màn hình hướng dẫn.",
            "trouble": "Nếu không mở được, tải lại bộ cài từ trang chính thức.",
            "blocks": [
              {
                "label": "Windows",
                "at": 12,
                "note": "Mở bộ cài VMware Workstation trên máy Windows đã chuẩn bị. Kiểm tra tên ứng dụng và nhà phát hành trước khi tiếp tục.",
                "lines": []
              }
            ]
          },
          {
            "title": "Hoàn tất cài đặt",
            "check": "Màn hình cuối báo cài đặt thành công và có nút Finish.",
            "trouble": "Nếu báo lỗi, khởi động lại máy rồi chạy trình cài lần nữa.",
            "blocks": [
              {
                "label": "Windows",
                "at": 38,
                "note": "Đọc từng tùy chọn cài đặt, chọn vị trí phù hợp và đợi trình cài hoàn tất. Chọn Finish.",
                "lines": []
              }
            ]
          },
          {
            "title": "Mở ứng dụng",
            "check": "Cửa sổ chính hiển thị trang chủ và nút tạo máy ảo mới.",
            "trouble": "Nếu không mở được ứng dụng, kiểm tra thông báo của Windows và yêu cầu hệ thống của bản đang cài.",
            "blocks": [
              {
                "label": "Windows",
                "at": 58,
                "note": "Mở VMware Workstation. Phần giấy phép trong Help phản ánh thời điểm quay video. Dùng giấy phép phù hợp với phiên bản của bạn.",
                "lines": []
              }
            ]
          }
        ]
      },
      {
        "ref": "3",
        "title": "Cài đặt Ubuntu Server (mạng bridge)",
        "text": "Bài tạo Ubuntu Server trong VMware, kiểm tra mạng, cài SSH và thiết lập IP tĩnh. Cuối bài lưu snapshot để dùng lại máy mẫu và kết nối từ terminal.",
        "points": [
          "Kiểm tra mạng bridge và gateway trước khi tạo/cấu hình server.",
          "Chọn disk cho VM; video đề xuất tối thiểu 20 GB và nhắc phương án ít tài nguyên hơn.",
          "Thiết lập thông tin server và chọn cài OpenSSH."
        ],
        "code": "ip -br address\nip route\nhostname -I\nsystemctl status ssh --no-pager\n# Từ host, thay địa chỉ đã kiểm tra\nssh <user-lab>@<ip-guest>",
        "exercise": "Đặt VM ở bridge nếu mạng cho phép, lấy IP guest và kết nối từ host. Nếu không thành công, lần lượt kiểm tra IP, route, dịch vụ SSH và firewall.",
        "verify": "Host SSH được vào đúng guest; ghi lại địa chỉ và user. Không nhầm IP host với IP guest.",
        "warning": "Thay Netplan qua SSH có thể làm mất kết nối; dùng console và netplan try nếu cấu hình hỗ trợ.",
        "source": "https://documentation.ubuntu.com/server/how-to/networking/configure-networks/",
        "quiz": {
          "question": "Bridge có làm server tự truy cập được từ internet không?",
          "options": [
            "Có, luôn luôn.",
            "Không, còn phụ thuộc routing, NAT và firewall phía ngoài.",
            "Chỉ khi đổi hostname."
          ],
          "correct": 1,
          "explanation": "Bridge chủ yếu mô tả cách guest nối vào mạng, không tự mở đường truy cập từ internet."
        },
        "id": 4,
        "chapter": 2,
        "timeline": [
          {
            "time": "0:11",
            "seconds": 11,
            "text": "Kiểm tra mạng bridge và gateway trước khi tạo/cấu hình server."
          },
          {
            "time": "3:31",
            "seconds": 211,
            "text": "Chọn disk cho VM; video đề xuất tối thiểu 20 GB và nhắc phương án ít tài nguyên hơn."
          },
          {
            "time": "6:39",
            "seconds": 399,
            "text": "Thiết lập thông tin server và chọn cài OpenSSH."
          },
          {
            "time": "7:50",
            "seconds": 470,
            "text": "Chỉnh cấu hình mạng dưới /etc/netplan để đặt IP tĩnh; địa chỉ phụ thuộc mạng lab."
          },
          {
            "time": "11:06",
            "seconds": 666,
            "text": "Tạo snapshot, khởi động lại và SSH từ máy cá nhân vào server."
          }
        ],
        "videoId": "DjlGte968ko",
        "videoUrl": "https://www.youtube.com/watch?v=DjlGte968ko",
        "captionLanguage": "vi",
        "duration": "12:28",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Đặt IP tĩnh cho Ubuntu ở chế độ Bridge",
        "labIntro": "Chuẩn bị máy ảo Ubuntu Server, chọn card mạng Bridge nối tới mạng LAN có quyền sử dụng. Cần tài khoản có sudo, dịch vụ SSH và một IP được cấp riêng. USER và HOST là tài khoản và IP mới của máy ảo.",
        "labRecap": {
          "question": "Vì sao máy ảo có mạng nhưng máy cá nhân vẫn không SSH được?",
          "answer": "Máy ảo có thể dùng sai card Bridge, chưa chạy dịch vụ SSH hoặc không cho phép kết nối từ máy cá nhân. Kiểm tra IP trên console trước khi tìm nguyên nhân ở SSH."
        },
        "lab": [
          {
            "title": "Đặt địa chỉ trong Netplan",
            "check": "Tệp YAML dùng đúng tên card mạng, địa chỉ kèm độ dài tiền tố và gateway của LAN.",
            "trouble": "Nếu tên tệp khác video, tìm tệp Netplan thực sự quản lý card mạng. Đừng tạo thêm cấu hình trùng.",
            "blocks": [
              {
                "label": "Ubuntu · console máy ảo",
                "note": "Ghi lại cấu hình cũ trước khi sửa. Xem đoạn sau 08:10 để đối chiếu cách điền YAML. Không chép IP của giảng viên.",
                "lines": [
                  {
                    "seconds": 460,
                    "command": "sudo -i",
                    "explain": "Chuyển sang phiên quản trị.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Quyền root cho phép sửa toàn bộ máy. Chỉ dùng trên máy lab."
                  },
                  {
                    "seconds": 490,
                    "command": "nano /etc/netplan/00-installer-config.yaml",
                    "explain": "Mở tệp cấu hình mạng bằng Nano. Đặt địa chỉ đã được cấp, gateway và DNS theo mạng lab.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Dùng dấu cách để thụt dòng trong YAML."
                  }
                ]
              }
            ]
          },
          {
            "title": "Áp dụng và kiểm tra từ máy cá nhân",
            "check": "IP trên card Bridge trùng HOST. Sau khi xác thực SSH, dấu nhắc lệnh thuộc máy ảo. Lưu snapshot sau khi kiểm tra.",
            "trouble": "Nếu địa chỉ không xuất hiện, xem lại thụt dòng YAML, card mạng và trạng thái kết nối của card trong VMware.",
            "blocks": [
              {
                "label": "Ubuntu · root",
                "note": "Lưu và đóng trình soạn thảo rồi áp dụng trên console.",
                "lines": [
                  {
                    "seconds": 640,
                    "command": "netplan apply",
                    "explain": "Nạp cấu hình mạng vừa lưu.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Đổi IP có thể ngắt SSH. Giữ cửa sổ console máy ảo để khôi phục."
                  },
                  {
                    "seconds": 663,
                    "command": "ip a",
                    "explain": "Đọc địa chỉ inet của đúng card, bỏ qua loopback.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              },
              {
                "label": "Máy cá nhân · terminal",
                "note": "Thay USER và HOST. Đối chiếu dấu vân tay máy chủ trong lần kết nối đầu.",
                "lines": [
                  {
                    "seconds": 731,
                    "command": "ssh USER@HOST",
                    "explain": "Mở phiên SSH bằng tài khoản Ubuntu.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "ref": "3.1",
        "title": "Cài đặt Ubuntu Server (mạng NAT)",
        "text": "Bài bổ sung cài Ubuntu dùng NAT, tạo một server template để clone cho các phần sau. Trọng tâm là kết nối SSH, cấu hình địa chỉ tĩnh và tổ chức môi trường lab.",
        "points": [
          "Tạo VM template làm nguồn clone thay vì cài lại mọi server.",
          "Đọc interface/địa chỉ mạng khi cài và chọn OpenSSH.",
          "Xác định IPv4 của guest và kết nối SSH bằng terminal."
        ],
        "code": "# Trong guest\nip -br address\nip route\nss -lnt\n# Trên host, nếu đã cấu hình host:2222 -> guest:22\nssh -p 2222 <user-lab>@127.0.0.1",
        "exercise": "Cấu hình một forwarding chỉ bind loopback của host nếu công cụ hỗ trợ. So sánh kết nối trực tiếp IP guest với kết nối qua cổng chuyển tiếp.",
        "verify": "Giải thích được hai cổng 2222 và 22 thuộc bên nào; kết nối đến đúng guest.",
        "warning": "Không bind dịch vụ lab ra mọi interface nếu chỉ cần dùng từ máy cá nhân.",
        "source": "https://documentation.ubuntu.com/server/how-to/networking/",
        "quiz": {
          "question": "Chuyển host:2222 sang guest:22 thì SSH từ host dùng cổng nào?",
          "options": [
            "22 trong mọi trường hợp.",
            "2222 cho đường chuyển tiếp đó.",
            "80."
          ],
          "correct": 1,
          "explanation": "Client gọi cổng đầu vào của forwarding; bên trong guest dịch vụ vẫn có thể nghe cổng 22."
        },
        "id": 5,
        "chapter": 2,
        "timeline": [
          {
            "time": "0:42",
            "seconds": 42,
            "text": "Tạo VM template làm nguồn clone thay vì cài lại mọi server."
          },
          {
            "time": "1:48",
            "seconds": 108,
            "text": "Đọc interface/địa chỉ mạng khi cài và chọn OpenSSH."
          },
          {
            "time": "3:21",
            "seconds": 201,
            "text": "Xác định IPv4 của guest và kết nối SSH bằng terminal."
          },
          {
            "time": "5:03",
            "seconds": 303,
            "text": "Đặt IP tĩnh thay DHCP; địa chỉ/gateway phải theo mạng NAT của bạn."
          },
          {
            "time": "6:18",
            "seconds": 378,
            "text": "Lưu môi trường mẫu để mở rộng các server phục vụ những quy trình tiếp theo."
          }
        ],
        "videoId": "v1zrrq7bfEQ",
        "videoUrl": "https://www.youtube.com/watch?v=v1zrrq7bfEQ",
        "captionLanguage": "vi",
        "duration": "7:19",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Chuyển máy Ubuntu NAT sang IP cố định",
        "labIntro": "Chọn NAT cho máy ảo. Ghi lại dải mạng NAT, gateway và địa chỉ DHCP hiện tại (OLD_HOST). Chọn NEW_HOST chưa sử dụng, ngoài vùng cấp phát động. USER là tài khoản Ubuntu.",
        "labRecap": {
          "question": "Khi clone máy mẫu, điều gì cần thay trước khi dùng đồng thời hai máy?",
          "answer": "Đặt IP riêng cho từng máy và kiểm tra tên máy. Hai bản sao giữ cùng IP tĩnh có thể làm kết nối không ổn định."
        },
        "lab": [
          {
            "title": "Vào máy qua IP đang hoạt động",
            "check": "Bạn đăng nhập được máy mẫu bằng OLD_HOST và mở đúng tệp mạng.",
            "trouble": "Nếu SSH hết thời gian chờ, kiểm tra card NAT và IP hiện tại từ console máy ảo.",
            "blocks": [
              {
                "label": "Máy cá nhân → Ubuntu",
                "note": "Từ máy chủ VMware, đăng nhập bằng IP hiện tại của máy ảo.",
                "lines": [
                  {
                    "seconds": 224,
                    "command": "ssh USER@OLD_HOST",
                    "explain": "Kết nối đến IP trước khi đổi.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 236,
                    "command": "sudo -i",
                    "explain": "Chuyển sang quyền quản trị.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Quyền root cho phép sửa toàn bộ máy. Chỉ dùng trên máy lab."
                  }
                ]
              },
              {
                "label": "Ubuntu · root",
                "note": "Từ 04:52, đối chiếu cách sửa YAML trong video. Dùng gateway NAT của VMware, lưu bản sao trước khi chỉnh.",
                "lines": [
                  {
                    "seconds": 292,
                    "command": "vi /etc/netplan/00-installer-config.yaml",
                    "explain": "Mở tệp Netplan bằng vi và đặt NEW_HOST theo dải NAT.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Đổi IP có thể ngắt SSH. Giữ cửa sổ console máy ảo để khôi phục."
                  }
                ]
              }
            ]
          },
          {
            "title": "Kiểm tra lại bằng IP mới",
            "check": "Phiên SSH mới xác thực thành công. Ghi lại NEW_HOST trước khi lưu máy mẫu.",
            "trouble": "Nếu SSH mất kết nối, dùng console để kiểm tra cấu hình. Chỉ quay về OLD_HOST khi máy còn giữ địa chỉ đó.",
            "blocks": [
              {
                "label": "Ubuntu · root",
                "note": "Lưu tệp xong mới nạp cấu hình.",
                "lines": [
                  {
                    "seconds": 360,
                    "command": "netplan apply",
                    "explain": "Áp dụng thay đổi mạng.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Đổi IP có thể ngắt SSH. Giữ cửa sổ console máy ảo để khôi phục."
                  }
                ]
              },
              {
                "label": "Máy cá nhân → Ubuntu",
                "note": "Mở cửa sổ terminal mới, thay NEW_HOST bằng IP vừa đặt.",
                "lines": [
                  {
                    "seconds": 364,
                    "command": "ssh USER@NEW_HOST",
                    "explain": "Xác nhận có thể đăng nhập qua IP tĩnh.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 373,
                    "command": "sudo -i",
                    "explain": "Kiểm tra tài khoản có thể mở phiên quản trị khi cần.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Quyền root cho phép sửa toàn bộ máy. Chỉ dùng trên máy lab."
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "ref": "4",
        "title": "Các lệnh Linux thông dụng",
        "text": "Video thực hành trực tiếp các lệnh điều hướng, quản lý file và đọc nội dung. Tác giả liên hệ việc xem cuối file với log dự án và giải thích khi nào cần quyền sudo.",
        "points": [
          "cd, đường dẫn / và ~; quan sát vị trí đang làm việc.",
          "Dùng Tab để hoàn thành tên, nhấn tiếp khi có nhiều tên khớp.",
          "Tạo thư mục; tiếp đó thực hành tạo, sao chép, di chuyển và xóa file/thư mục."
        ],
        "code": "mkdir -p ~/devops-lab/files\ncd ~/devops-lab/files\nprintf 'hello\\n' > hello.txt\ncp hello.txt hello.backup.txt\nls -la\ncat hello.txt",
        "exercise": "Tạo cây thư mục lab, sao lưu một file rồi sửa bản gốc. So sánh hai file bằng diff.",
        "verify": "Phân biệt được file đang sửa với bản sao lưu; giải thích pwd trước và sau cd.",
        "warning": "Dấu > ghi đè file, còn >> nối thêm. Kiểm tra đường dẫn trước khi redirect.",
        "source": "https://www.gnu.org/software/coreutils/manual/coreutils.html",
        "quiz": {
          "question": "Lệnh nào nối nội dung vào cuối file?",
          "options": [
            "echo hello > notes.txt",
            "echo hello >> notes.txt",
            "cat > /dev/null"
          ],
          "correct": 1,
          "explanation": ">> append; > có thể làm mất nội dung cũ."
        },
        "id": 6,
        "chapter": 2,
        "timeline": [
          {
            "time": "1:43",
            "seconds": 103,
            "text": "cd, đường dẫn / và ~; quan sát vị trí đang làm việc."
          },
          {
            "time": "3:14",
            "seconds": 194,
            "text": "Dùng Tab để hoàn thành tên, nhấn tiếp khi có nhiều tên khớp."
          },
          {
            "time": "4:59",
            "seconds": 299,
            "text": "Tạo thư mục; tiếp đó thực hành tạo, sao chép, di chuyển và xóa file/thư mục."
          },
          {
            "time": "8:47",
            "seconds": 527,
            "text": "echo, ghi nội dung vào file, đọc nội dung và lấy các dòng cuối bằng tail."
          },
          {
            "time": "11:52",
            "seconds": 712,
            "text": "sudo để thực hiện thao tác cần quyền; phân biệt user thường và root."
          }
        ],
        "videoId": "qhVLR_6aqK0",
        "videoUrl": "https://www.youtube.com/watch?v=qhVLR_6aqK0",
        "captionLanguage": "en-US",
        "duration": "13:09",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Tạo cây thư mục và đọc log trong Linux",
        "labIntro": "Dùng tài khoản thử nghiệm với thư mục cá nhân trống. USER và HOST đại diện cho tài khoản và máy lab. Kiểm tra các tên data, data1, title.txt và log.txt chưa chứa dữ liệu cần giữ.",
        "labRecap": {
          "question": "Khi nào nên dùng >> thay vì >?",
          "answer": "Dùng >> để nối thêm dòng vào cuối tệp. Dấu > thay nội dung cũ, nên dễ làm mất lịch sử nếu dùng nhầm với tệp log."
        },
        "lab": [
          {
            "title": "Xác định vị trí và di chuyển trong cây thư mục",
            "check": "Bạn giải thích được vì sao cd log từ /var đưa tới /var/log, còn cd không có đối số đưa về thư mục cá nhân.",
            "trouble": "Nếu đường dẫn tương đối không tồn tại, kiểm tra thư mục hiện tại trước khi thử lại.",
            "blocks": [
              {
                "label": "Máy cá nhân → Ubuntu",
                "note": "Thay USER và HOST rồi vào phiên SSH.",
                "lines": [
                  {
                    "seconds": 23,
                    "command": "ssh USER@HOST",
                    "explain": "Đăng nhập máy lab.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 33,
                    "command": "pwd",
                    "explain": "In đường dẫn hiện tại.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 48,
                    "command": "whoami",
                    "explain": "Xem tài khoản hiệu lực.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              },
              {
                "label": "Ubuntu · điều hướng",
                "note": "So sánh đường dẫn bắt đầu bằng / với tên thư mục tương đối.",
                "lines": [
                  {
                    "seconds": 115,
                    "command": "cd /",
                    "explain": "Về gốc hệ thống tệp.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 125,
                    "command": "cd /var",
                    "explain": "Đi thẳng tới /var.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 133,
                    "command": "cd log",
                    "explain": "Vào thư mục log bên trong /var.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 152,
                    "command": "cd ..",
                    "explain": "Lùi lên một cấp.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 152,
                    "command": "cd",
                    "explain": "Quay về thư mục cá nhân.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              }
            ]
          },
          {
            "title": "So sánh các cách liệt kê tệp",
            "check": "Ở dạng dài, bạn tìm được quyền, chủ sở hữu và nhóm. Với -a, tên bắt đầu bằng dấu chấm cũng xuất hiện.",
            "trouble": "Nếu danh sách đổi thứ tự, kiểm tra tùy chọn -t trước khi kết luận có tệp mới.",
            "blocks": [
              {
                "label": "Ubuntu · chỉ đọc",
                "note": "Các đường dẫn tuyệt đối giúp xem nội dung mà không phải đổi thư mục.",
                "lines": [
                  {
                    "seconds": 177,
                    "command": "ls /",
                    "explain": "Xem các thư mục cấp cao nhất.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 183,
                    "command": "ls /var/",
                    "explain": "Xem nội dung /var.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 222,
                    "command": "ls /var/log",
                    "explain": "Xem tên các tệp log.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 230,
                    "command": "ls -l /var/log",
                    "explain": "Dùng -l để xem thông tin chi tiết.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 248,
                    "command": "ls -a /",
                    "explain": "Dùng -a để hiện cả mục ẩn.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 270,
                    "command": "ls -t /",
                    "explain": "Sắp xếp theo thời điểm sửa đổi, mới nhất trước.",
                    "source": "terminal",
                    "review": false,
                    "copy": true
                  },
                  {
                    "seconds": 283,
                    "command": "ls -lta /",
                    "explain": "Gộp dạng dài, sắp xếp thời gian và hiện mục ẩn.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              }
            ]
          },
          {
            "title": "Tạo thư mục lồng nhau và tệp thử",
            "check": "Trong data có data1 và data.txt. Trong data1 có data11.",
            "trouble": "Nếu thiếu thư mục cha, mkdir thường thất bại. Đối chiếu với cách dùng -p trong video.",
            "blocks": [
              {
                "label": "Ubuntu · thư mục cá nhân",
                "note": "Bắt đầu từ thư mục cá nhân. Lần tạo lồng đầu tiên minh họa trường hợp thiếu thư mục cha.",
                "lines": [
                  {
                    "seconds": 303,
                    "command": "mkdir data",
                    "explain": "Tạo thư mục data.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 310,
                    "command": "ls",
                    "explain": "Tìm data trong danh sách.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 319,
                    "command": "mkdir data/data1/data11",
                    "explain": "Thử tạo data11 khi data1 chưa tồn tại.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 339,
                    "command": "mkdir -p data/data1/data11",
                    "explain": "Tạo luôn các cấp cha còn thiếu.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 339,
                    "command": "ls data/",
                    "explain": "Kiểm tra tên data1.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 350,
                    "command": "ls data/data1/",
                    "explain": "Kiểm tra cấp con data11.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 357,
                    "command": "touch data/data.txt",
                    "explain": "Tạo tệp rỗng nếu chưa có, nếu có thì cập nhật mốc thời gian.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 360,
                    "command": "ls data/",
                    "explain": "So sánh danh sách sau khi tạo tệp.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              }
            ]
          },
          {
            "title": "Phân biệt xóa tệp và xóa thư mục",
            "check": "Thư mục data vẫn tồn tại. Những mục thử nghiệm đã xóa không còn trong danh sách.",
            "trouble": "Thông báo đích là thư mục cho biết bạn đang dùng cách xóa tệp. Dừng lại để kiểm tra đường dẫn và nội dung trước khi quyết định.",
            "blocks": [
              {
                "label": "Ubuntu · minh họa thao tác xóa",
                "note": "Chỉ quan sát nếu bạn chưa chắc đây là dữ liệu thử nghiệm.",
                "lines": [
                  {
                    "seconds": 379,
                    "command": "rm data/data.txt",
                    "explain": "Xóa tệp vừa tạo.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Tệp bị xóa trực tiếp."
                  },
                  {
                    "seconds": 389,
                    "command": "rm data/data1/",
                    "explain": "Thử xóa thư mục như một tệp thông thường.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Không thêm tùy chọn ép xóa khi chưa kiểm tra đích."
                  },
                  {
                    "seconds": 396,
                    "command": "rm -r data/data1/data11/",
                    "explain": "Tùy chọn -r xóa cả cây bên dưới data11.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Chỉ áp dụng cho thư mục thử do bạn tạo."
                  },
                  {
                    "seconds": 410,
                    "command": "ls data/data1/",
                    "explain": "Xem các mục còn lại trong data1.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 417,
                    "command": "rm -rf data/data1",
                    "explain": "Video kết hợp -r với -f để xóa cây data1 mà không hỏi lại.",
                    "source": "terminal",
                    "review": false,
                    "warning": "Chỉ xem minh họa. Có thể mất dữ liệu vĩnh viễn."
                  },
                  {
                    "seconds": 423,
                    "command": "ls data/",
                    "explain": "Kiểm tra phần còn lại của data.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              }
            ]
          },
          {
            "title": "Sao chép rồi đổi tên",
            "check": "Trong thư mục cá nhân có data1.txt chuyển từ /tmp và data1 là thư mục đã đổi tên.",
            "trouble": "Nếu đích trùng tên, dừng lại để kiểm tra trước khi di chuyển. Đích là một thư mục có sẵn có thể khiến dữ liệu nằm sâu thêm một cấp.",
            "blocks": [
              {
                "label": "Ubuntu · máy lab riêng",
                "note": "Chỉ dùng /tmp trên máy lab riêng và khi các tên đích chưa tồn tại.",
                "lines": [
                  {
                    "seconds": 445,
                    "command": "cp data/ /tmp/",
                    "explain": "Thử sao chép thư mục khi chưa có -r.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 452,
                    "command": "cp -r data/ /tmp/",
                    "explain": "Sao chép thư mục cùng nội dung.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 456,
                    "command": "touch data.txt",
                    "explain": "Tạo tệp thử ở thư mục hiện tại.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 460,
                    "command": "ls",
                    "explain": "Xác nhận data.txt xuất hiện.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 462,
                    "command": "cp data.txt /tmp/",
                    "explain": "Sao chép một tệp, không cần -r.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 466,
                    "command": "ls /tmp/",
                    "explain": "Tìm hai bản sao trong /tmp.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 506,
                    "command": "mv /tmp/data.txt data1.txt",
                    "explain": "Di chuyển tệp về thư mục hiện tại đồng thời đổi tên.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 506,
                    "command": "ls",
                    "explain": "Kiểm tra data1.txt.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 519,
                    "command": "mv /tmp/data/ data1",
                    "explain": "Di chuyển và đổi tên thư mục.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              }
            ]
          },
          {
            "title": "Ghi đè, nối dòng và theo dõi log",
            "check": "title.txt có hai dòng kết thúc bằng 1 và 2. log.txt chỉ có dòng cuối.",
            "trouble": "Nếu tail -f đứng yên, có thể chưa có dòng mới. Dùng Ctrl+C khi đã quan sát xong.",
            "blocks": [
              {
                "label": "Ubuntu · tệp văn bản",
                "note": "AUTHOR thay cho tên trong ví dụ. So sánh nội dung sau mỗi lần ghi.",
                "lines": [
                  {
                    "seconds": 544,
                    "command": "echo \"devops for fresher by AUTHOR\"",
                    "explain": "In chuỗi ra terminal.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 564,
                    "command": "echo \"devops for fresher by AUTHOR\" > title.txt",
                    "explain": "Chuyển đầu ra vào title.txt.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Dấu > ghi đè tệp nếu đã tồn tại."
                  },
                  {
                    "seconds": 574,
                    "command": "cat title.txt",
                    "explain": "Đọc dòng vừa ghi.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 582,
                    "command": "echo \"devops for fresher by AUTHOR 1\" > title.txt",
                    "explain": "Ghi lại nội dung với số 1 ở cuối.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Nội dung cũ bị thay thế."
                  },
                  {
                    "seconds": 583,
                    "command": "cat title.txt",
                    "explain": "Kiểm tra chỉ còn dòng mới.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 597,
                    "command": "echo \"devops for fresher by AUTHOR 2\" >> title.txt",
                    "explain": "Nối thêm dòng có số 2 mà giữ dòng trước.",
                    "source": "terminal",
                    "review": false
                  },
                  {
                    "seconds": 598,
                    "command": "cat title.txt",
                    "explain": "Kiểm tra cả hai dòng.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              },
              {
                "label": "Ubuntu · log",
                "note": "Đọc phần cuối tệp thay vì in toàn bộ.",
                "lines": [
                  {
                    "seconds": 636,
                    "command": "tail -n 1 title.txt",
                    "explain": "Chỉ lấy một dòng cuối.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 658,
                    "command": "tail -n 1 title.txt > log.txt",
                    "explain": "Ghi riêng dòng cuối vào log.txt.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Thay nội dung log.txt nếu đã có."
                  },
                  {
                    "seconds": 661,
                    "command": "cat log.txt",
                    "explain": "Xem kết quả tách dòng.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 678,
                    "command": "tail -f log.txt",
                    "explain": "Theo dõi các dòng mới được ghi thêm.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              }
            ]
          },
          {
            "title": "Nhận biết thao tác cần quyền quản trị",
            "check": "Bạn phân biệt được quyền đọc tệp nguồn với quyền ghi ở thư mục đích.",
            "trouble": "Nếu gặp Permission denied, xác nhận đường dẫn và quyền trước. Không tự nâng quyền chỉ để bỏ qua lỗi.",
            "blocks": [
              {
                "label": "Ubuntu · quan sát trong video",
                "note": "Không cần tạo tệp trong /var để hoàn thành lab này.",
                "lines": [
                  {
                    "seconds": 730,
                    "command": "cp data1.txt /var/",
                    "explain": "Thử chép tệp vào thư mục do hệ thống quản lý.",
                    "source": "terminal",
                    "review": false,
                    "warning": "Chỉ quan sát."
                  },
                  {
                    "seconds": 739,
                    "command": "sudo cp data1.txt /var/",
                    "explain": "Video thêm sudo để thực hiện riêng thao tác chép với quyền quản trị.",
                    "source": "terminal",
                    "review": false,
                    "warning": "Có thể ghi đè tệp hệ thống."
                  },
                  {
                    "seconds": 749,
                    "command": "ls /var/",
                    "explain": "Kiểm tra nội dung thư mục đích.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 770,
                    "command": "sudo -i",
                    "explain": "So sánh việc mở cả phiên root với sudo cho từng lệnh.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Quyền root cho phép sửa toàn bộ máy. Chỉ dùng trên máy lab."
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "ref": "5",
        "title": "Cách sử dụng Vim trong Linux",
        "text": "Bài giới thiệu các thao tác Vim cần thiết để sửa cấu hình: mở file, chuyển chế độ, chỉnh dòng, tìm kiếm rồi lưu hoặc bỏ thay đổi.",
        "points": [
          "Cài Vim trên Ubuntu bằng apt với quyền phù hợp.",
          "Mở file bằng vi; i để nhập và Esc để trở lại chế độ lệnh.",
          "Thực hành dd xóa dòng, u hoàn tác, yy sao chép và p dán; phụ đề có thể nhận sai tên phím."
        ],
        "code": "cp ~/devops-lab/files/hello.txt ~/devops-lab/files/hello.before-vim.txt\nvim ~/devops-lab/files/hello.txt\n# Trong Vim: i -> nhập nội dung -> Esc -> :wq -> Enter\ncat ~/devops-lab/files/hello.txt",
        "exercise": "Thêm một dòng, lưu, mở lại rồi thử thoát không lưu một thay đổi khác. So sánh file sau cả hai lần.",
        "verify": "Bạn thoát Vim được và biết thay đổi nào đã được ghi xuống disk.",
        "warning": "Không thử sửa file cấu hình hệ thống đầu tiên khi chưa quen thao tác; dùng file trong thư mục lab.",
        "source": "https://vimhelp.org/usr_02.txt.html",
        "quiz": {
          "question": "Muốn bỏ thay đổi chưa lưu và thoát Vim?",
          "options": [
            ":wq",
            ":q!",
            ":w"
          ],
          "correct": 1,
          "explanation": ":q! thoát và bỏ thay đổi chưa lưu; :wq ghi file trước khi thoát."
        },
        "id": 7,
        "chapter": 2,
        "timeline": [
          {
            "time": "0:30",
            "seconds": 30,
            "text": "Cài Vim trên Ubuntu bằng apt với quyền phù hợp."
          },
          {
            "time": "1:06",
            "seconds": 66,
            "text": "Mở file bằng vi; i để nhập và Esc để trở lại chế độ lệnh."
          },
          {
            "time": "2:00",
            "seconds": 120,
            "text": "Thực hành dd xóa dòng, u hoàn tác, yy sao chép và p dán; phụ đề có thể nhận sai tên phím."
          },
          {
            "time": "2:28",
            "seconds": 148,
            "text": "Tìm bằng /, lưu/thoát bằng :x hoặc bỏ thay đổi bằng :q!."
          }
        ],
        "videoId": "uK2xiRITSUE",
        "videoUrl": "https://www.youtube.com/watch?v=uK2xiRITSUE",
        "captionLanguage": "vi",
        "duration": "3:09",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Sửa và tìm nội dung với Vim",
        "labIntro": "Trên Ubuntu, chọn thư mục thử nghiệm có thể ghi. Dùng data.txt không chứa dữ liệu cần giữ. Lệnh bắt đầu bằng / hoặc dấu hai chấm được gõ bên trong Vim.",
        "labRecap": {
          "question": "Khi nào dùng :x và khi nào dùng :q!?",
          "answer": ":x lưu nội dung đã thay đổi trước khi thoát. :q! bỏ phần sửa chưa lưu trong bộ đệm hiện tại."
        },
        "lab": [
          {
            "title": "Mở tệp và nhập vài dòng",
            "check": "Trong bộ đệm có vài dòng văn bản, ít nhất một dòng chứa chữ số 5.",
            "trouble": "Nếu gõ chữ mà con trỏ chỉ di chuyển, bạn đang ở chế độ thường. Chuyển sang chế độ nhập rồi thử lại.",
            "blocks": [
              {
                "label": "Ubuntu · terminal",
                "note": "Bỏ qua phần cài đặt nếu Vim đã có sẵn. Sau khi mở tệp, chuyển sang chế độ nhập theo video.",
                "lines": [
                  {
                    "seconds": 60,
                    "command": "sudo apt install vim -y",
                    "explain": "Cài Vim. Tùy chọn -y tự xác nhận việc cài đặt.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Xem danh sách gói và nguồn cài đặt trước khi xác nhận."
                  },
                  {
                    "seconds": 81,
                    "command": "vi data.txt",
                    "explain": "Mở tệp data.txt hoặc tạo bộ đệm mới nếu chưa có tệp.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              }
            ]
          },
          {
            "title": "Tìm số 5 và lưu thay đổi",
            "check": "Con trỏ tới vị trí khớp và bạn trở lại terminal sau khi lưu.",
            "trouble": "Nếu ký tự / xuất hiện trong nội dung, nhấn Esc để về chế độ thường trước khi tìm.",
            "blocks": [
              {
                "label": "Vim · chế độ thường",
                "note": "Nhấn Esc trước khi gõ. Dùng Enter để xác nhận từng thao tác.",
                "lines": [
                  {
                    "seconds": 157,
                    "command": "/5",
                    "explain": "Tìm lần xuất hiện tiếp theo của chữ số 5.",
                    "source": "editor",
                    "review": false
                  },
                  {
                    "seconds": 163,
                    "command": ":x",
                    "explain": "Ghi tệp nếu có thay đổi rồi thoát Vim.",
                    "source": "editor",
                    "review": false,
                    "warning": "Thao tác này lưu nội dung đã sửa."
                  }
                ]
              }
            ]
          },
          {
            "title": "Thử thoát mà không lưu",
            "check": "Khi mở lại, phần đã lưu bằng :x vẫn còn. Chỉnh sửa thử cuối cùng đã bị bỏ.",
            "trouble": "Nếu Vim hỏi về thay đổi chưa lưu, chọn giữ hay bỏ nội dung trước khi thoát.",
            "blocks": [
              {
                "label": "Ubuntu · terminal",
                "note": "Mở lại tệp và thử sửa một dòng bất kỳ.",
                "lines": [
                  {
                    "seconds": 166,
                    "command": "vi data.txt",
                    "explain": "Xem lại nội dung đã lưu trong data.txt.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              },
              {
                "label": "Vim · chế độ thường",
                "note": "Trở lại chế độ thường khi đã thử sửa.",
                "lines": [
                  {
                    "seconds": 177,
                    "command": ":q!",
                    "explain": "Thoát và bỏ thay đổi chưa lưu.",
                    "source": "editor",
                    "review": false,
                    "warning": "Chỉ dùng khi chắc chắn không cần phần vừa sửa."
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "ref": "6",
        "title": "Các câu lệnh Linux khác",
        "text": "Bài bổ sung nhóm lệnh xem tài nguyên, đổi hostname, quản lý tiến trình và kiểm tra kết nối giữa server. Công cụ thiếu được cài qua apt trước khi sử dụng.",
        "points": [
          "top để quan sát tiến trình/tài nguyên; tiếp theo đổi hostname và reboot.",
          "Dùng netstat; khi chưa có thì cài gói net-tools.",
          "Đọc user, PID và câu lệnh trong danh sách process."
        ],
        "code": "ps aux | head\nss -lnt\nsystemctl --failed --no-pager\njournalctl -u nginx -n 30 --no-pager\ncurl -I http://127.0.0.1",
        "exercise": "Với Nginx đã cài trên Ubuntu lab, xác định process, service, cổng và HTTP status. Nếu chưa cài, dùng một service hiện có để luyện đọc trạng thái.",
        "verify": "Bạn chỉ ra được ứng dụng lỗi vì không chạy, không nghe cổng hay phản hồi HTTP bất thường.",
        "warning": "Một số log cần quyền đọc; dùng sudo có mục đích, không thay quyền toàn bộ /var/log.",
        "source": "https://www.freedesktop.org/software/systemd/man/latest/journalctl.html",
        "quiz": {
          "question": "Process chạy nhưng HTTP không vào được: nên kiểm tra thêm gì?",
          "options": [
            "Cổng bind và đường đi request.",
            "Chỉ đổi tên process.",
            "Bỏ qua vì process chạy là đủ."
          ],
          "correct": 0,
          "explanation": "Process tồn tại không chứng minh nó lắng nghe đúng IP/cổng hoặc phục vụ request đúng."
        },
        "id": 8,
        "chapter": 2,
        "timeline": [
          {
            "time": "0:48",
            "seconds": 48,
            "text": "top để quan sát tiến trình/tài nguyên; tiếp theo đổi hostname và reboot."
          },
          {
            "time": "2:43",
            "seconds": 163,
            "text": "Dùng netstat; khi chưa có thì cài gói net-tools."
          },
          {
            "time": "3:41",
            "seconds": 221,
            "text": "Đọc user, PID và câu lệnh trong danh sách process."
          },
          {
            "time": "4:39",
            "seconds": 279,
            "text": "Thử kết nối TCP bằng telnet tới IP/port server khác."
          },
          {
            "time": "5:38",
            "seconds": 338,
            "text": "traceroute theo TCP/cổng; cuối bài hướng dẫn apt remove công cụ."
          }
        ],
        "videoId": "RUGdhS0TMMo",
        "videoUrl": "https://www.youtube.com/watch?v=RUGdhS0TMMo",
        "captionLanguage": "vi",
        "duration": "7:18",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Kiểm tra tài nguyên, tiến trình và kết nối",
        "labIntro": "Dùng máy Ubuntu lab có thể khởi động lại. USER và HOST là tài khoản và máy lab. Các đích mạng đã được thay bằng tên mẫu, chỉ thử trong mạng bạn quản lý.",
        "labRecap": {
          "question": "Vì sao ping có phản hồi nhưng trang web vẫn không mở?",
          "answer": "Ping kiểm tra phản hồi ICMP. Dịch vụ web cần tiến trình lắng nghe trên cổng phù hợp và kết nối TCP được cho phép."
        },
        "lab": [
          {
            "title": "Phân biệt RAM, dung lượng đĩa và CPU",
            "check": "Bạn đọc được RAM khả dụng, dung lượng còn trống trên / và tiến trình đang dùng nhiều CPU.",
            "trouble": "Nếu dung lượng đĩa còn nhiều nhưng ứng dụng chậm, kiểm tra bộ nhớ và CPU riêng.",
            "blocks": [
              {
                "label": "Ubuntu · terminal",
                "note": "Đọc từng chỉ số trên cùng máy để tránh nhầm giữa các tài nguyên.",
                "lines": [
                  {
                    "seconds": 26,
                    "command": "free -m",
                    "explain": "Xem bộ nhớ theo MiB, chú ý cột available.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 45,
                    "command": "df -h /",
                    "explain": "Xem dung lượng hệ thống tệp chứa thư mục gốc ở đơn vị dễ đọc.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 50,
                    "command": "top",
                    "explain": "Theo dõi tiến trình theo thời gian thực. Nhấn q để thoát.",
                    "source": "terminal",
                    "review": false,
                    "copy": true
                  }
                ]
              }
            ]
          },
          {
            "title": "Đổi tên máy và đăng nhập lại",
            "check": "Trong phiên SSH mới, bạn nhận ra tên lab-server trên dấu nhắc nếu cấu hình shell hiển thị hostname.",
            "trouble": "Nếu mất kết nối, chờ máy khởi động xong rồi kiểm tra IP tại console. Đổi hostname không tự tạo bản ghi DNS.",
            "blocks": [
              {
                "label": "Ubuntu · quản trị",
                "note": "Chỉ làm trên máy riêng. Video khởi động lại sau khi đổi tên.",
                "lines": [
                  {
                    "seconds": 89,
                    "command": "sudo hostnamectl set-hostname lab-server",
                    "explain": "Đặt hostname thành lab-server.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Thay đổi tên của máy đang kết nối."
                  },
                  {
                    "seconds": 112,
                    "command": "sudo reboot",
                    "explain": "Khởi động lại với quyền quản trị.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Máy sẽ ngắt kết nối và dừng các dịch vụ đang chạy."
                  }
                ]
              },
              {
                "label": "Máy cá nhân → Ubuntu",
                "note": "Thay thông tin kết nối theo máy vừa khởi động.",
                "lines": [
                  {
                    "seconds": 116,
                    "command": "ssh USER@HOST",
                    "explain": "Mở lại phiên SSH.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 133,
                    "command": "sudo -i",
                    "explain": "Chuyển sang quyền quản trị để cài gói.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Quyền root cho phép sửa toàn bộ máy. Chỉ dùng trên máy lab."
                  }
                ]
              }
            ]
          },
          {
            "title": "Ghép cổng lắng nghe với tiến trình",
            "check": "Bạn xác định được một cổng dịch vụ trên máy và tiến trình tương ứng.",
            "trouble": "Nếu netstat chưa có, kiểm tra gói net-tools. Nếu thiếu thông tin PID, xem lại quyền của phiên làm việc.",
            "blocks": [
              {
                "label": "Ubuntu · máy lab",
                "note": "So sánh kết quả trước và sau khi cài gói. Tránh chia sẻ đầu ra có tham số riêng tư.",
                "lines": [
                  {
                    "seconds": 169,
                    "command": "netstat -tlpun",
                    "explain": "Xem socket TCP, UDP đang lắng nghe cùng địa chỉ số và tiến trình.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 182,
                    "command": "apt install net-tools",
                    "explain": "Cài bộ công cụ chứa netstat khi máy còn thiếu.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Xem danh sách gói và nguồn cài đặt trước khi xác nhận."
                  },
                  {
                    "seconds": 189,
                    "command": "netstat -tlpun",
                    "explain": "Kiểm tra lại cột địa chỉ cục bộ và PID.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 219,
                    "command": "ps -ef",
                    "explain": "Xem danh sách tiến trình để đối chiếu PID và tài khoản chạy.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Tham số tiến trình có thể chứa dữ liệu nhạy cảm."
                  }
                ]
              }
            ]
          },
          {
            "title": "So sánh phản hồi mạng với kết nối dịch vụ",
            "check": "Bạn phân biệt được phản hồi ICMP, khả năng kết nối TCP và đường đi đến máy đích.",
            "trouble": "Nếu một chặng không trả lời, chưa thể kết luận đích bị lỗi. Đối chiếu trạng thái dịch vụ ngay trên máy lab.",
            "blocks": [
              {
                "label": "Ubuntu · mạng lab riêng",
                "note": "Dùng hai máy thử nghiệm HOST_A và HOST_B của bạn. Đích ping được ẩn thành PING_HOST. Không nhập thông tin đăng nhập qua Telnet.",
                "lines": [
                  {
                    "seconds": 244,
                    "command": "ping PING_HOST",
                    "explain": "Kiểm tra phản hồi ICMP rồi dùng Ctrl+C để dừng.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 296,
                    "command": "telnet HOST_A 80",
                    "explain": "Kiểm tra kết nối TCP đến dịch vụ HTTP thứ nhất.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 313,
                    "command": "telnet HOST_B 80",
                    "explain": "So sánh với dịch vụ thứ hai trên cùng cổng.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 352,
                    "command": "traceroute -T -p 80 HOST_A",
                    "explain": "Quan sát các chặng bằng TCP, đặt cổng đích với -p.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 364,
                    "command": "apt install traceroute -y",
                    "explain": "Cài traceroute nếu chưa có. -y tự xác nhận.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Xem danh sách gói và nguồn cài đặt trước khi xác nhận."
                  },
                  {
                    "seconds": 376,
                    "command": "traceroute -T -p 80 HOST_A",
                    "explain": "Đọc từng chặng sau khi cài công cụ.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              }
            ]
          },
          {
            "title": "Quan sát ảnh hưởng khi gỡ gói",
            "check": "Bạn biết netstat trong bài đến từ gói nào.",
            "trouble": "Nếu còn cần netstat cho bài sau, giữ gói và chỉ theo dõi đoạn cuối.",
            "blocks": [
              {
                "label": "Ubuntu · minh họa",
                "note": "Không cần gỡ gói để hoàn thành phần kiểm tra tài nguyên.",
                "lines": [
                  {
                    "seconds": 409,
                    "command": "apt remove net-tools",
                    "explain": "Gỡ net-tools trên máy thử nghiệm.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Các tiện ích trong gói có thể mất sau khi gỡ."
                  },
                  {
                    "seconds": 419,
                    "command": "netstat -tlpun",
                    "explain": "Kiểm tra netstat có còn dùng được không.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "ref": "7",
        "title": "Quyền truy cập trong Linux",
        "text": "Video đi từ quản lý user/group đến quyền sở hữu và quyền rwx. Tác giả dùng ví dụ file/thư mục để giải thích quyền của owner, group và người dùng khác.",
        "points": [
          "So sánh useradd với adduser và xem các user được tạo.",
          "Xem danh sách user, xóa user, tạo group và thay đổi thành viên group.",
          "Tách quyền sở hữu khỏi quyền truy cập; thay owner/group bằng chown."
        ],
        "code": "id\nmkdir -p ~/devops-lab/permissions\nprintf '#!/bin/sh\\necho lab-ok\\n' > ~/devops-lab/permissions/check.sh\nchmod 750 ~/devops-lab/permissions/check.sh\nls -l ~/devops-lab/permissions/check.sh\n~/devops-lab/permissions/check.sh",
        "exercise": "Tạo script trong lab, thử chạy trước/sau khi thêm quyền execute. Giải thích mode 750 cho từng nhóm quyền.",
        "verify": "Owner có rwx, group có r-x và others không có quyền; script in lab-ok.",
        "warning": "Không dùng chmod -R 777 để chữa mọi lỗi. Không chạy chown đệ quy trên thư mục hệ thống theo ví dụ.",
        "source": "https://www.gnu.org/software/coreutils/manual/html_node/File-permissions.html",
        "quiz": {
          "question": "Mode 640 cho group quyền gì?",
          "options": [
            "Đọc và ghi.",
            "Chỉ đọc.",
            "Thực thi."
          ],
          "correct": 1,
          "explanation": "6 = rw-, 4 = r--, 0 = ---. Quyền trên thư mục có cách diễn giải riêng."
        },
        "id": 9,
        "chapter": 2,
        "timeline": [
          {
            "time": "1:36",
            "seconds": 96,
            "text": "So sánh useradd với adduser và xem các user được tạo."
          },
          {
            "time": "3:20",
            "seconds": 200,
            "text": "Xem danh sách user, xóa user, tạo group và thay đổi thành viên group."
          },
          {
            "time": "5:46",
            "seconds": 346,
            "text": "Tách quyền sở hữu khỏi quyền truy cập; thay owner/group bằng chown."
          },
          {
            "time": "7:29",
            "seconds": 449,
            "text": "Đổi quyền sở hữu đệ quy cho thư mục và nội dung bên trong."
          },
          {
            "time": "11:24",
            "seconds": 684,
            "text": "Thư mục cần quyền x để đi qua; quy đổi r=4, w=2, x=1 và đọc kết quả ls -l."
          }
        ],
        "videoId": "U5Oufnvomt4",
        "videoUrl": "https://www.youtube.com/watch?v=U5Oufnvomt4",
        "captionLanguage": "en-US",
        "duration": "14:32",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Phân quyền cho nhóm trên thư mục dùng chung",
        "labIntro": "Dùng máy ảo có snapshot. Thay USER_A, USER_B bằng hai tên tài khoản thử hợp lệ chưa tồn tại và HOST bằng máy lab. Hai nhóm devops1, devops2 cũng cần là nhóm thử riêng.",
        "labRecap": {
          "question": "Thay chủ sở hữu thư mục có tự đổi chủ các tệp con không?",
          "answer": "Không. Trong bài, chown thông thường chỉ đổi thư mục đích. Thêm -R mới áp dụng cho cả cây bên dưới."
        },
        "lab": [
          {
            "title": "So sánh cách tạo tài khoản",
            "check": "Bạn phân biệt phiên của USER_A, USER_B và tài khoản quản trị.",
            "trouble": "Nếu tên tài khoản đã có sẵn, dùng máy mẫu mới thay vì chỉnh tài khoản của người khác.",
            "blocks": [
              {
                "label": "Ubuntu · console quản trị",
                "note": "Ghi nhớ phiên đang dùng để không chạy nhầm với quyền root.",
                "lines": [
                  {
                    "seconds": 107,
                    "command": "sudo -i",
                    "explain": "Mở phiên quản trị.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Quyền root cho phép sửa toàn bộ máy. Chỉ dùng trên máy lab."
                  },
                  {
                    "seconds": 113,
                    "command": "useradd USER_A",
                    "explain": "Tạo tài khoản thứ nhất bằng useradd.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 121,
                    "command": "adduser USER_B",
                    "explain": "Tạo tài khoản thứ hai bằng quy trình tương tác của adduser.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Không ghi mật khẩu vào tài liệu lab."
                  },
                  {
                    "seconds": 167,
                    "command": "su USER_A",
                    "explain": "Chuyển sang tài khoản thứ nhất.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 172,
                    "command": "exit",
                    "explain": "Thoát về phiên trước.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 175,
                    "command": "su USER_B",
                    "explain": "Chuyển sang tài khoản thứ hai.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              },
              {
                "label": "Máy cá nhân · phiên SSH riêng",
                "note": "Kiểm tra kết nối từ terminal khác rồi trở lại console quản trị.",
                "lines": [
                  {
                    "seconds": 191,
                    "command": "ssh USER_B@HOST",
                    "explain": "Thử đăng nhập bằng tài khoản thứ hai.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 197,
                    "command": "exit",
                    "explain": "Đóng phiên hiện tại.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              }
            ]
          },
          {
            "title": "Thêm và bỏ thành viên nhóm",
            "check": "Tên devops2 xuất hiện sau khi thêm và biến mất sau khi gỡ thành viên. USER_B vẫn tồn tại.",
            "trouble": "Nếu phiên đăng nhập cũ chưa cập nhật quyền nhóm, mở phiên mới.",
            "blocks": [
              {
                "label": "Ubuntu · root",
                "note": "Giữ lại devops2 cho phần phân quyền. Chỉ dùng tên nhóm thử chưa tồn tại.",
                "lines": [
                  {
                    "seconds": 230,
                    "command": "groupadd devops1",
                    "explain": "Tạo nhóm thứ nhất.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 233,
                    "command": "groupadd devops2",
                    "explain": "Tạo nhóm thứ hai.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 241,
                    "command": "delgroup devops1",
                    "explain": "Xóa nhóm thử thứ nhất.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Xác nhận đây là nhóm vừa tạo."
                  },
                  {
                    "seconds": 261,
                    "command": "usermod -aG devops2 USER_B",
                    "explain": "-G chỉ định nhóm bổ sung và -a giữ lại các nhóm cũ.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 293,
                    "command": "groups USER_B",
                    "explain": "Kiểm tra danh sách nhóm của USER_B.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 328,
                    "command": "deluser USER_B devops2",
                    "explain": "Bỏ USER_B khỏi devops2. Đây là thao tác gỡ thành viên.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 335,
                    "command": "groups USER_B",
                    "explain": "So sánh danh sách sau khi gỡ.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              }
            ]
          },
          {
            "title": "Đổi nhóm của thư mục và tệp con",
            "check": "Sau lần đổi đệ quy, thư mục datas và data1.txt đều có nhóm devops2.",
            "trouble": "Nếu nhóm thư mục đúng nhưng nhóm tệp con chưa đổi, so sánh phạm vi hai lần chown.",
            "blocks": [
              {
                "label": "Ubuntu · root",
                "note": "Chọn thư mục làm việc thử nghiệm chưa có datas. Chú ý cột chủ sở hữu và nhóm.",
                "lines": [
                  {
                    "seconds": 364,
                    "command": "mkdir datas",
                    "explain": "Tạo thư mục thử.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 373,
                    "command": "touch datas/data1.txt",
                    "explain": "Tạo tệp con.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 376,
                    "command": "ls -l datas/",
                    "explain": "Xem thông tin tệp con.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 385,
                    "command": "ls -l",
                    "explain": "Xem thông tin thư mục từ thư mục cha.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 428,
                    "command": "chown root:devops2 datas/",
                    "explain": "Đặt chủ là root và nhóm là devops2 cho thư mục.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 440,
                    "command": "ls -l",
                    "explain": "Kiểm tra nhóm của datas.",
                    "source": "terminal",
                    "review": false,
                    "copy": true
                  },
                  {
                    "seconds": 447,
                    "command": "ls -l datas/",
                    "explain": "So sánh với nhóm của tệp con.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 472,
                    "command": "chown -R root:devops2 datas/",
                    "explain": "Đổi chủ và nhóm cho cả cây dữ liệu.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Kiểm tra kỹ đường dẫn trước khi dùng -R."
                  },
                  {
                    "seconds": 475,
                    "command": "ls -l datas/",
                    "explain": "Đối chiếu nhóm mới của tệp con.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              }
            ]
          },
          {
            "title": "So sánh ký hiệu rwx với số 750",
            "check": "Quyền của datas là drwxr-x---. Nhóm được liệt kê và đi vào thư mục nhưng không được tạo tệp.",
            "trouble": "Nếu USER_B vẫn bị từ chối, nhớ rằng bạn vừa gỡ người dùng khỏi nhóm. Các thư mục cha cũng cần cho phép đi qua.",
            "blocks": [
              {
                "label": "Ubuntu · thư mục cha",
                "note": "Đọc ba cụm quyền theo thứ tự chủ, nhóm và người khác. Các lệnh này chỉ thay đổi thư mục datas.",
                "lines": [
                  {
                    "seconds": 629,
                    "command": "chmod g=rwx datas/",
                    "explain": "Cho nhóm quyền đọc, ghi và đi vào thư mục.",
                    "source": "terminal",
                    "review": false,
                    "warning": "Nhóm có thể thay đổi các mục trong thư mục."
                  },
                  {
                    "seconds": 632,
                    "command": "ls -l",
                    "explain": "Quan sát ba ký tự ở giữa.",
                    "source": "terminal",
                    "review": false,
                    "copy": true
                  },
                  {
                    "seconds": 668,
                    "command": "chmod u=rwx,g=rx,o=- datas/",
                    "explain": "Chủ có đủ quyền, nhóm có đọc và đi vào, người khác không có quyền.",
                    "source": "terminal",
                    "review": false,
                    "copy": false
                  },
                  {
                    "seconds": 673,
                    "command": "ls -l",
                    "explain": "Ghi lại chuỗi quyền mới.",
                    "source": "terminal",
                    "review": false,
                    "copy": true
                  },
                  {
                    "seconds": 758,
                    "command": "chmod 750 datas/",
                    "explain": "7 tương ứng 4+2+1, 5 là 4+1, 0 là không có quyền.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 765,
                    "command": "ls -l",
                    "explain": "So sánh với kết quả của cách viết ký hiệu.",
                    "source": "terminal",
                    "review": false,
                    "copy": true
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "ref": "8",
        "title": "Tư duy triển khai mọi dự án",
        "text": "Bài đưa ra khung phân tích trước khi triển khai: môi trường/công cụ cần thiết, file cấu hình, cách build và cách run. Tác giả nhấn mạnh thư mục riêng và user chạy ứng dụng riêng.",
        "points": [
          "Xác định công cụ và phiên bản dự án cần; không cài phiên bản thấp hơn yêu cầu.",
          "Phân biệt file chức năng, file cấu hình và các file mô tả hệ thống.",
          "Build tạo đầu ra; run sử dụng đầu ra đó để chạy ứng dụng."
        ],
        "code": "# Trong thư mục dự án cần triển khai\nls -la\nfind . -maxdepth 2 -name 'package.json' -o -name 'pom.xml' -o -name 'README*'\n# Đọc README và file khai báo trước khi chọn lệnh build\nss -lnt",
        "exercise": "Với todolist đã có, đọc package.json và ghi lại lệnh build, nơi sinh artifact, cách phục vụ HTTP và cách lưu dữ liệu ứng dụng.",
        "verify": "Có sơ đồ triển khai gồm nguồn, artifact, service, cấu hình, cổng và phép kiểm tra.",
        "warning": "Không chạy install script của dự án chưa kiểm tra chỉ vì thấy một file package.json.",
        "source": "https://12factor.net/",
        "quiz": {
          "question": "File nào phù hợp đưa sang web server của frontend tĩnh?",
          "options": [
            "Toàn bộ node_modules nếu muốn ít lỗi.",
            "Artifact sau build, thường là dist/.",
            "Chỉ package.json."
          ],
          "correct": 1,
          "explanation": "Web server tĩnh phục vụ HTML/CSS/JS được tạo bởi bước build; không cần toàn bộ môi trường phát triển."
        },
        "id": 10,
        "chapter": 2,
        "timeline": [
          {
            "time": "2:21",
            "seconds": 141,
            "text": "Xác định công cụ và phiên bản dự án cần; không cài phiên bản thấp hơn yêu cầu."
          },
          {
            "time": "3:05",
            "seconds": 185,
            "text": "Phân biệt file chức năng, file cấu hình và các file mô tả hệ thống."
          },
          {
            "time": "3:43",
            "seconds": 223,
            "text": "Build tạo đầu ra; run sử dụng đầu ra đó để chạy ứng dụng."
          },
          {
            "time": "4:28",
            "seconds": 268,
            "text": "Mỗi dự án có thư mục và user riêng; tránh chạy ứng dụng bằng root."
          }
        ],
        "videoId": "Ri2TFd8ddyg",
        "videoUrl": "https://www.youtube.com/watch?v=Ri2TFd8ddyg",
        "captionLanguage": "vi",
        "duration": "5:33",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video."
      },
      {
        "ref": "9",
        "title": "Triển khai các dự án Frontend",
        "text": "Video dùng todolist Vue.js, hướng dẫn đọc dự án và tự tìm cách build/run, sau đó triển khai theo nhiều cách. Bài không chỉ nói về Nginx mà còn có cách chạy và quản lý tiến trình.",
        "points": [
          "Đưa source todolist lên server và giải nén.",
          "Research cách build Vue thay vì chỉ chép một lệnh có sẵn.",
          "Đọc vue.config.js để xác định cấu hình cổng."
        ],
        "code": "# Trong dự án frontend lab, sau khi chọn Node tương thích\nnode --version\nnpm --version\nnpm run build\n# Sau khi đã cài/cấu hình Nginx trên Ubuntu lab\nsudo nginx -t\ncurl -I http://127.0.0.1",
        "exercise": "Với source frontend lab, ghi lại ba hướng xuất hiện trong bài: chạy trực tiếp, phục vụ artifact Vue bằng Nginx, và quản lý React bằng systemd. Xác định file cấu hình và user cho từng hướng.",
        "verify": "Trang hiển thị và asset trả HTTP thành công. Refresh route không làm xuất hiện 404 ngoài dự kiến.",
        "warning": "Không dùng npm run serve làm dịch vụ production. Nếu dự án dùng phiên bản đã hết hỗ trợ, ghi rõ nhu cầu nâng cấp trước vận hành thật.",
        "source": "https://nginx.org/en/docs/beginners_guide.html",
        "quiz": {
          "question": "Build frontend thành công nhưng JS trả 404 thường cần kiểm tra gì?",
          "options": [
            "Base URL và đường dẫn asset ở nơi deploy.",
            "Mật khẩu database ngay lập tức.",
            "Chỉ số CPU của editor."
          ],
          "correct": 0,
          "explanation": "Deploy dưới subpath có thể làm asset trỏ sai dù index.html đã tải được."
        },
        "id": 11,
        "chapter": 2,
        "timeline": [
          {
            "time": "2:57",
            "seconds": 177,
            "text": "Đưa source todolist lên server và giải nén."
          },
          {
            "time": "6:05",
            "seconds": 365,
            "text": "Research cách build Vue thay vì chỉ chép một lệnh có sẵn."
          },
          {
            "time": "9:07",
            "seconds": 547,
            "text": "Đọc vue.config.js để xác định cấu hình cổng."
          },
          {
            "time": "12:04",
            "seconds": 724,
            "text": "Đọc scripts trong package.json và chạy thử frontend bằng npm run serve."
          },
          {
            "time": "15:12",
            "seconds": 912,
            "text": "Cấu hình Nginx phục vụ todolist và kiểm tra quyền thư mục."
          },
          {
            "time": "20:13",
            "seconds": 1213,
            "text": "Minh họa chạy dự án React bằng service systemd."
          }
        ],
        "labTitle": "Đưa ToDoList lên Nginx và chạy Vision bằng systemd",
        "labIntro": "Bạn sẽ đưa bản build Vue lên Nginx rồi chạy ứng dụng React bằng systemd. Chuẩn bị todolist.zip và vision.zip trên Windows, cùng một máy Ubuntu thử nghiệm có SSH và quyền sudo. Chỉ dùng mã nguồn tin cậy.",
        "lab": [
          {
            "title": "Chuyển mã nguồn lên Ubuntu",
            "check": "Bạn thấy todolist.zip trong thư mục cá nhân của đúng tài khoản Ubuntu. So sánh kích thước với bản gốc nếu nghi ngờ quá trình truyền bị gián đoạn.",
            "blocks": [
              {
                "label": "Windows · PowerShell",
                "note": "Mở PowerShell tại thư mục chứa todolist.zip. Trong lệnh mẫu, thay cả hai chữ USER bằng tên đăng nhập Ubuntu và HOST bằng địa chỉ máy chủ.",
                "lines": [
                  {
                    "seconds": 145,
                    "command": "scp todolist.zip USER@HOST:/home/USER",
                    "explain": "Chép tệp qua SSH. Phần trước dấu @ là tài khoản, sau dấu hai chấm là thư mục nhận trên máy chủ."
                  }
                ]
              },
              {
                "label": "Ubuntu · phiên SSH",
                "note": "Mở phiên SSH đến máy Ubuntu bằng tài khoản nhận tệp, sau đó kiểm tra thư mục cá nhân.",
                "lines": [
                  {
                    "seconds": 157,
                    "command": "ls",
                    "copy": true,
                    "explain": "Tìm todolist.zip trong danh sách tệp trên máy Ubuntu."
                  }
                ]
              }
            ],
            "trouble": "Bạn đã tải tệp lên nhưng không thấy tệp trong thư mục dự án trên máy chủ. Đường dẫn đích lúc sao chép có thể bị sai, hãy kiểm tra lại thư mục đích bạn đã nhập."
          },
          {
            "title": "Giải nén và đưa dự án vào /projects",
            "check": "Thư mục sau khi giải nén nằm đúng trong /projects/todolist, có đủ nội dung của dự án và không bị lồng thêm một thư mục thừa.",
            "blocks": [
              {
                "label": "Ubuntu · tài khoản có sudo",
                "note": "Chuyển sang root trên máy lab rồi cài công cụ giải nén. Các lệnh tiếp theo vẫn ở quyền root.",
                "lines": [
                  {
                    "seconds": 178,
                    "command": "sudo -i",
                    "warning": "Chỉ dùng trên máy lab. Từ đây bạn có thể thay đổi toàn bộ hệ thống.",
                    "explain": "Mở phiên đăng nhập quản trị. Thư mục hiện tại thường chuyển về /root."
                  },
                  {
                    "seconds": 184,
                    "command": "apt install unzip",
                    "explain": "Cài gói được nêu sau install từ kho phần mềm của Ubuntu."
                  }
                ]
              },
              {
                "label": "Ubuntu · root",
                "note": "Quay lại thư mục nhận tệp, thay USER như bước 1. So sánh hai lần liệt kê trước và sau khi giải nén.",
                "lines": [
                  {
                    "seconds": 188,
                    "command": "cd /home/USER/",
                    "explain": "Chuyển thư mục làm việc đến đường dẫn được chỉ định."
                  },
                  {
                    "seconds": 189,
                    "command": "ls",
                    "copy": true,
                    "explain": "Đảm bảo đang ở đúng thư mục chứa tệp ZIP trước khi giải nén."
                  },
                  {
                    "seconds": 193,
                    "command": "unzip todolist.zip",
                    "explain": "Giải nén tệp ZIP vào thư mục hiện tại."
                  },
                  {
                    "seconds": 195,
                    "command": "ls",
                    "copy": true,
                    "explain": "Tìm thư mục todolist vừa tạo sau khi giải nén."
                  }
                ]
              },
              {
                "label": "Ubuntu · root",
                "note": "Nếu /projects đã có sẵn, bỏ qua mkdir. Kiểm tra đích chưa có thư mục cùng tên trước khi chuyển.",
                "lines": [
                  {
                    "seconds": 219,
                    "command": "mkdir /projects",
                    "explain": "Tạo thư mục dùng chung để đặt các dự án."
                  },
                  {
                    "seconds": 226,
                    "command": "mv todolist /projects/",
                    "explain": "Chuyển thư mục đã giải nén vào /projects, giữ nguyên tên."
                  },
                  {
                    "seconds": 227,
                    "command": "ls -l /projects/",
                    "copy": true,
                    "explain": "Cột đầu cho biết loại và quyền truy cập. Ký tự d ở đầu dòng chỉ thư mục."
                  }
                ]
              }
            ],
            "trouble": "Sau khi giải nén, hệ thống báo không tìm thấy tệp cần thiết dù tệp nén có đủ nội dung. Tệp nén thường chứa thêm một thư mục bọc ngoài, hãy mở thư mục đó và đưa nội dung lên đúng cấp."
          },
          {
            "title": "Giao quyền cho tài khoản todolist",
            "check": "Dòng todolist có chủ sở hữu và nhóm đều là todolist. Sau khi đổi quyền, tìm chuỗi drwxr-x--- ở đầu dòng.",
            "blocks": [
              {
                "label": "Ubuntu · root",
                "note": "Tạo tài khoản chạy ứng dụng. Kiểm tra kỹ đường dẫn vì -R thay đổi toàn bộ cây thư mục.",
                "lines": [
                  {
                    "seconds": 242,
                    "command": "adduser todolist",
                    "explain": "Tạo người dùng mới trên Ubuntu/Debian và hỏi từng bước như mật khẩu, thông tin cá nhân."
                  },
                  {
                    "seconds": 271,
                    "command": "chown -R todolist:todolist /projects/todolist/",
                    "warning": "Kiểm tra đường dẫn trước khi đổi chủ sở hữu của cả thư mục.",
                    "explain": "Đổi chủ sở hữu và nhóm. Tùy chọn -R áp dụng thay đổi cho cả cây thư mục."
                  },
                  {
                    "seconds": 276,
                    "command": "ls -l /projects/",
                    "copy": true,
                    "explain": "Đọc cột chủ sở hữu và nhóm. Cả hai phải là todolist."
                  }
                ]
              },
              {
                "label": "Ubuntu · root",
                "note": "So sánh cột quyền của thư mục với lần kiểm tra trước.",
                "lines": [
                  {
                    "seconds": 338,
                    "command": "chmod -R 750 /projects/todolist/",
                    "warning": "Quyền 750 cũng cấp quyền thực thi cho tệp thường khi áp dụng đệ quy. Không dùng mặc định cho mọi dự án.",
                    "explain": "Đặt quyền đệ quy cho thư mục và mọi thứ bên trong: chủ sở hữu đọc/ghi/chạy (7), nhóm đọc/chạy (5), người khác không có quyền (0)."
                  },
                  {
                    "seconds": 339,
                    "command": "ls -l /projects/",
                    "copy": true,
                    "explain": "Kiểm tra lại quyền ở đầu dòng sau khi thay đổi."
                  }
                ]
              }
            ],
            "trouble": "Ứng dụng hoặc máy chủ web báo không có quyền đọc hay ghi tệp. Quyền sở hữu hoặc quyền truy cập của tệp có thể chưa đúng, hãy kiểm tra xem người dùng chạy dịch vụ có được phép truy cập tệp không."
          },
          {
            "title": "Đọc cấu hình và build ứng dụng Vue",
            "check": "Ở 11:42, thư mục dist/ chứa index.html, favicon.ico, css/ và js/. Hãy xác nhận đủ tài nguyên trước khi cấu hình Nginx.",
            "blocks": [
              {
                "label": "Ubuntu · root",
                "note": "Video cài Node.js và npm từ kho gói Ubuntu. Kiểm tra yêu cầu phiên bản của dự án trước khi làm theo.",
                "lines": [
                  {
                    "seconds": 444,
                    "command": "apt update",
                    "explain": "Cập nhật danh sách gói phần mềm có sẵn từ kho, nhưng chưa nâng cấp phần mềm nào."
                  },
                  {
                    "seconds": 449,
                    "command": "apt install nodejs",
                    "explain": "Cài gói được nêu sau install từ kho phần mềm của Ubuntu."
                  },
                  {
                    "seconds": 453,
                    "command": "apt install npm",
                    "explain": "Cài gói được nêu sau install từ kho phần mềm của Ubuntu."
                  }
                ]
              },
              {
                "label": "Ubuntu → todolist",
                "note": "Chuyển tài khoản rồi xem mã nguồn. Trong src/ có App.vue và main.js. Đối chiếu hai tệp cấu hình bên dưới trước khi cài phụ thuộc.",
                "lines": [
                  {
                    "seconds": 485,
                    "command": "su todolist",
                    "explain": "Chuyển sang tài khoản dự án và giữ thư mục làm việc hiện tại."
                  },
                  {
                    "seconds": 489,
                    "command": "cd /projects/todolist/",
                    "copy": true,
                    "explain": "Chuyển thư mục làm việc đến đường dẫn được chỉ định."
                  },
                  {
                    "seconds": 492,
                    "command": "ls",
                    "copy": true,
                    "explain": "Liệt kê tên các file và thư mục trong thư mục hiện tại."
                  },
                  {
                    "seconds": 499,
                    "command": "ls src/",
                    "copy": true,
                    "explain": "Liệt kê mã nguồn bên trong src/ mà không chuyển thư mục."
                  },
                  {
                    "seconds": 514,
                    "command": "vi package.json",
                    "explain": "Mở tệp. Nhấn i để sửa, Esc rồi :wq để lưu và thoát hoặc :q! để bỏ thay đổi."
                  },
                  {
                    "seconds": 549,
                    "command": "vi vue.config.js",
                    "explain": "Mở tệp. Nhấn i để sửa, Esc rồi :wq để lưu và thoát hoặc :q! để bỏ thay đổi."
                  },
                  {
                    "seconds": 567,
                    "command": "npm install",
                    "warning": "Quá trình cài đặt có thể chạy script của dự án. Chỉ dùng mã nguồn tin cậy.",
                    "explain": "Tải và cài các thư viện khai báo trong package.json vào thư mục node_modules."
                  },
                  {
                    "seconds": 579,
                    "command": "npm run build",
                    "explain": "Lần thử đầu gặp lỗi phiên bản Node. Xem cách xác định nguyên nhân ở cuối bước này."
                  },
                  {
                    "command": "exit",
                    "seconds": 635,
                    "explain": "Thoát phiên tài khoản dự án để quay lại tài khoản trước đó."
                  }
                ]
              },
              {
                "label": "Ubuntu · sau khi đổi phiên bản Node",
                "note": "Lần build đầu trong video thất bại. Giảng viên trở về root lúc 10:35 để đổi Node. Phần cài đặt bằng script từ mạng được lược bỏ. Khi đã có phiên bản tương thích, kiểm tra lại và build bằng tài khoản todolist.",
                "lines": [
                  {
                    "seconds": 656,
                    "command": "node -v",
                    "copy": true,
                    "explain": "In phiên bản Node hiện tại. Video hiển thị v18.19.0 ở lần kiểm tra này."
                  },
                  {
                    "seconds": 663,
                    "command": "su todolist",
                    "explain": "Chuyển sang tài khoản dự án và giữ thư mục làm việc hiện tại."
                  },
                  {
                    "seconds": 667,
                    "command": "cd /projects/todolist/",
                    "copy": true,
                    "explain": "Chuyển thư mục làm việc đến đường dẫn được chỉ định."
                  },
                  {
                    "seconds": 671,
                    "command": "npm run build",
                    "explain": "Chạy script build khai báo trong package.json. Với ToDoList, bản tĩnh nằm trong dist/."
                  },
                  {
                    "seconds": 700,
                    "command": "ls",
                    "copy": true,
                    "explain": "Liệt kê tên các file và thư mục trong thư mục hiện tại."
                  },
                  {
                    "seconds": 702,
                    "command": "ls dist/",
                    "copy": true,
                    "explain": "Kiểm tra sản phẩm build. Nginx sẽ đọc các tệp ở đây thay vì mã trong src/."
                  }
                ]
              },
              {
                "label": "Ubuntu · todolist",
                "note": "Chạy thử Vue trên cổng 3000. Dừng máy chủ thử nghiệm bằng Ctrl+C trước khi thoát phiên để Vision có thể dùng cùng cổng ở bước 7.",
                "lines": [
                  {
                    "seconds": 726,
                    "command": "vi package.json",
                    "explain": "Mở tệp. Nhấn i để sửa, Esc rồi :wq để lưu và thoát hoặc :q! để bỏ thay đổi."
                  },
                  {
                    "seconds": 739,
                    "command": "npm run serve",
                    "explain": "Chạy script serve trong package.json, thường để khởi động server chạy thử dự án."
                  },
                  {
                    "seconds": 761,
                    "command": "exit",
                    "explain": "Thoát phiên tài khoản dự án để quay lại tài khoản trước đó."
                  }
                ]
              }
            ],
            "trouble": "Bước build dự án dừng lại với lỗi dù mã nguồn không thay đổi. Phiên bản Node trên máy chủ có thể không khớp với dự án, hãy đối chiếu phiên bản đang dùng với yêu cầu ghi trong tài liệu dự án.",
            "configs": [
              {
                "seconds": 543,
                "title": "package.json · trích mục scripts",
                "code": "\"scripts\": {\n  \"serve\": \"vue-cli-service serve\",\n  \"build\": \"vue-cli-service build\"\n}",
                "note": "Trích đoạn để đọc trong tệp hiện có. serve chạy máy chủ phát triển, còn build tạo bản tĩnh để Nginx phục vụ."
              },
              {
                "seconds": 552,
                "title": "vue.config.js · trích phần devServer",
                "code": "devServer: {\n  port: 3000\n},",
                "note": "Đây là cổng máy chủ phát triển của ToDoList. Nếu chạy cả hai dự án trên cùng máy, dừng phiên serve trước bước 7 để tránh chiếm cổng 3000 của Vision."
              }
            ]
          },
          {
            "title": "Phục vụ thư mục dist bằng Nginx",
            "check": "Mở địa chỉ máy lab trên cổng 8081. Nếu trình duyệt báo 500 như ở 16:58, chuyển sang bước 6. Cấu hình đúng cú pháp chưa đảm bảo Nginx đọc được tệp.",
            "blocks": [
              {
                "label": "Ubuntu · root",
                "note": "Cài Nginx và xem tiến trình đang lắng nghe. Lưu bản sao cấu hình trước khi sửa.",
                "lines": [
                  {
                    "seconds": 767,
                    "command": "apt install nginx -y",
                    "warning": "Tùy chọn -y tự xác nhận yêu cầu cài gói.",
                    "explain": "Cài gói được nêu sau install từ kho phần mềm của Ubuntu."
                  },
                  {
                    "seconds": 778,
                    "command": "netstat -tlpun",
                    "copy": true,
                    "explain": "Hiển thị các cổng TCP và UDP đang lắng nghe (-t TCP, -u UDP, -l listening, -p tiến trình, -n hiện số thay vì tên)."
                  },
                  {
                    "seconds": 834,
                    "command": "cd /etc/nginx/",
                    "copy": true,
                    "explain": "Chuyển thư mục làm việc đến đường dẫn được chỉ định."
                  },
                  {
                    "seconds": 835,
                    "command": "ls",
                    "copy": true,
                    "explain": "Liệt kê tên các file và thư mục trong thư mục hiện tại."
                  }
                ]
              },
              {
                "label": "Ubuntu · /etc/nginx",
                "note": "Đổi cổng của site mặc định từ 80 sang 8999 như trong video. Chỉ khởi động lại nếu kiểm tra cú pháp thành công. Ở 14:34, kiểm tra cả IPv4 và IPv6.",
                "lines": [
                  {
                    "seconds": 846,
                    "command": "vi sites-available/default",
                    "explain": "Mở tệp. Nhấn i để sửa, Esc rồi :wq để lưu và thoát hoặc :q! để bỏ thay đổi."
                  },
                  {
                    "seconds": 859,
                    "command": "nginx -t",
                    "copy": true,
                    "explain": "Kiểm tra cú pháp cấu hình. Nếu báo lỗi, sửa đúng tệp và dòng được chỉ ra trước khi tiếp tục."
                  },
                  {
                    "seconds": 872,
                    "command": "systemctl restart nginx",
                    "explain": "Dừng rồi khởi động lại dịch vụ. Trang có thể tạm gián đoạn."
                  },
                  {
                    "seconds": 874,
                    "command": "netstat -tlpn",
                    "copy": true,
                    "explain": "Hiển thị các cổng TCP đang lắng nghe kèm tiến trình sử dụng và địa chỉ dạng số, không gồm UDP."
                  }
                ]
              },
              {
                "label": "Ubuntu · /etc/nginx",
                "note": "Tạo site ToDoList trên cổng 8081. Đường dẫn root phải trỏ đến bản build trong dist/. Lưu tệp rồi kiểm tra cú pháp trước khi khởi động lại.",
                "lines": [
                  {
                    "seconds": 906,
                    "command": "vi conf.d/todolist.conf",
                    "explain": "Mở tệp. Nhấn i để sửa, Esc rồi :wq để lưu và thoát hoặc :q! để bỏ thay đổi."
                  },
                  {
                    "seconds": 1000,
                    "command": "nginx -t",
                    "copy": true,
                    "explain": "Kiểm tra lại cả cấu hình sau khi thêm site ToDoList."
                  },
                  {
                    "seconds": 1010,
                    "command": "systemctl restart nginx",
                    "explain": "Dừng rồi khởi động lại dịch vụ. Trang có thể tạm gián đoạn."
                  }
                ]
              }
            ],
            "configs": [
              {
                "seconds": 853,
                "title": "/etc/nginx/sites-available/default · trích khối server",
                "code": "listen 8999 default_server;\nlisten [::]:8999 default_server;",
                "note": "Ở cuối giây 14:13, site mặc định đã đổi cổng từ 80 sang 8999 cho cả IPv4 và IPv6. Chỉ sửa hai dòng này trong khối server hiện có trên máy lab. Trước khi cấu hình site mới, truy cập cổng 80 có thể bị từ chối."
              },
              {
                "seconds": 994,
                "title": "/etc/nginx/conf.d/todolist.conf · bản đầu",
                "code": "server {\n  listen 8081;\n  root /projects/todolist/dist/;\n  index index.html;\n  try_files $uri $uri/ /index.html;\n}",
                "note": "Truy cập http://HOST:8081/. Nginx tìm tệp, rồi thư mục tương ứng với đường dẫn. Nếu không có, Nginx chuyển về index.html để Vue xử lý tuyến đường. Trong video, lần thử lúc 16:58 gặp lỗi 500."
              }
            ],
            "trouble": "Nginx không khởi động hoặc không tải lại sau khi bạn sửa cấu hình. Tệp cấu hình có thể có lỗi cú pháp như thiếu dấu chấm phẩy hoặc dấu ngoặc, hãy kiểm tra cấu hình trước khi tải lại."
          },
          {
            "title": "Xử lý lỗi 500 và kiểm tra quyền của Nginx",
            "check": "Ở 19:25, video đã mở được ToDoList trực tiếp qua http://HOST/ mà không cần ghi cổng. Thay HOST bằng địa chỉ máy lab rồi kiểm tra thêm các tệp CSS và JS trong Network.",
            "blocks": [
              {
                "label": "Ubuntu · root",
                "note": "Xác nhận bản build tồn tại và xem nhóm sở hữu dự án.",
                "lines": [
                  {
                    "seconds": 1027,
                    "command": "ls /projects/todolist/",
                    "copy": true,
                    "explain": "Liệt kê tên các file và thư mục trong thư mục hiện tại."
                  },
                  {
                    "seconds": 1030,
                    "command": "ls /projects/todolist/dist/",
                    "copy": true,
                    "explain": "Liệt kê tên các file và thư mục trong thư mục hiện tại."
                  },
                  {
                    "seconds": 1040,
                    "command": "ls -l /projects/",
                    "copy": true,
                    "explain": "Liệt kê dạng chi tiết gồm quyền, chủ sở hữu, nhóm, dung lượng và ngày sửa của từng mục."
                  }
                ]
              },
              {
                "label": "Ubuntu · root",
                "note": "Xác nhận worker dùng tài khoản www-data trong nginx.conf. Trong video, nhóm todolist có quyền đọc và đi vào thư mục dự án. Sau khi cập nhật nhóm, khởi động lại Nginx để worker nhận quyền mới.",
                "lines": [
                  {
                    "seconds": 1065,
                    "command": "vi /etc/nginx/nginx.conf",
                    "explain": "Mở tệp. Nhấn i để sửa, Esc rồi :wq để lưu và thoát hoặc :q! để bỏ thay đổi."
                  },
                  {
                    "seconds": 1096,
                    "command": "usermod -aG todolist www-data",
                    "warning": "Thành viên nhóm được hưởng quyền của nhóm trên cả những tài nguyên khác. Kiểm tra phạm vi trước khi thêm.",
                    "explain": "-G chỉ định nhóm phụ. -a giữ các nhóm hiện có khi thêm www-data vào nhóm todolist."
                  },
                  {
                    "seconds": 1103,
                    "command": "systemctl restart nginx",
                    "explain": "Khởi động lại Nginx để các worker mới nhận danh sách nhóm đã cập nhật."
                  }
                ]
              },
              {
                "label": "Ubuntu · root",
                "note": "Ở 18:32, ToDoList đã hiện trên cổng 8081. Sau đó giảng viên chuyển site sang cổng 80. Kiểm tra cổng còn trống và kiểm tra cú pháp như bước 5 trước khi nạp lại.",
                "lines": [
                  {
                    "seconds": 1120,
                    "command": "vi /etc/nginx/conf.d/todolist.conf",
                    "explain": "Mở tệp. Nhấn i để sửa, Esc rồi :wq để lưu và thoát hoặc :q! để bỏ thay đổi."
                  },
                  {
                    "seconds": 1148,
                    "command": "nginx -s reload",
                    "explain": "Nạp lại cấu hình Nginx đang chạy mà không làm gián đoạn các kết nối hiện có."
                  }
                ]
              }
            ],
            "configs": [
              {
                "seconds": 1072,
                "title": "/etc/nginx/nginx.conf · trích dòng user",
                "code": "user www-data;",
                "note": "Dòng này xác định tài khoản worker trên máy lab. Đọc để kiểm tra quyền ở bước 6, không thay cả tệp. Sau khi thêm www-data vào nhóm todolist và khởi động lại Nginx, trang hiển thị qua cổng 8081 lúc 18:32."
              },
              {
                "seconds": 1125,
                "title": "/etc/nginx/conf.d/todolist.conf · đổi cổng ở bước 6",
                "code": "listen 80;",
                "note": "Chỉ thay dòng listen 8081; trong khối server đã tạo. Cổng 80 cần còn trống. Sau khi kiểm tra cú pháp và nạp lại cấu hình, truy cập http://HOST/."
              }
            ],
            "trouble": "Nếu vẫn gặp lỗi 500, kiểm tra nhật ký lỗi Nginx, đường dẫn root và tệp index.html. Nếu gặp 403, kiểm tra thêm quyền đi qua từng thư mục cha và quyền đọc tệp của tài khoản worker."
          },
          {
            "title": "Quản lý dự án React Vision bằng systemd",
            "check": "Dịch vụ vision ở trạng thái active (running). Kiểm tra cổng 3000 và mở trang để chắc chắn bạn thấy Vision thay vì máy chủ phát triển Vue.",
            "blocks": [
              {
                "label": "Windows · PowerShell",
                "note": "Chuyển vision.zip sang máy lab. Thay USER và HOST như bước 1.",
                "lines": [
                  {
                    "seconds": 1232,
                    "command": "scp .\\vision.zip USER@HOST:/home/USER",
                    "explain": "Chép tệp qua SSH. Phần trước dấu @ là tài khoản, sau dấu hai chấm là thư mục nhận trên máy chủ."
                  }
                ]
              },
              {
                "label": "Ubuntu · root",
                "note": "Trên Ubuntu, trở lại thư mục cá nhân đã nhận vision.zip trước khi giải nén. Kiểm tra đường dẫn và chủ sở hữu trước khi áp dụng thay đổi đệ quy.",
                "lines": [
                  {
                    "seconds": 1236,
                    "command": "unzip vision.zip",
                    "explain": "Giải nén tệp ZIP vào thư mục hiện tại."
                  },
                  {
                    "seconds": 1241,
                    "command": "mv vision /projects/",
                    "explain": "Chuyển thư mục đã giải nén vào /projects, giữ nguyên tên."
                  },
                  {
                    "seconds": 1246,
                    "command": "adduser vision",
                    "explain": "Tạo người dùng mới trên Ubuntu/Debian và hỏi từng bước như mật khẩu, thông tin cá nhân."
                  },
                  {
                    "seconds": 1256,
                    "command": "chown -R vision. /projects/vision/",
                    "warning": "Dấu chấm cuối tên tài khoản trong video cần được kiểm tra trên hệ điều hành của bạn.",
                    "explain": "Đổi chủ sở hữu và nhóm. Tùy chọn -R áp dụng thay đổi cho cả cây thư mục."
                  },
                  {
                    "seconds": 1260,
                    "command": "chmod -R 750 /projects/vision/",
                    "warning": "Quyền thực thi cũng sẽ áp dụng cho các tệp thường.",
                    "explain": "Đặt quyền đệ quy cho thư mục và mọi thứ bên trong: chủ sở hữu đọc/ghi/chạy (7), nhóm đọc/chạy (5), người khác không có quyền (0)."
                  },
                  {
                    "seconds": 1265,
                    "command": "cd /projects/vision/",
                    "copy": true,
                    "explain": "Chuyển thư mục làm việc đến đường dẫn được chỉ định."
                  },
                  {
                    "seconds": 1266,
                    "command": "ls",
                    "copy": true,
                    "explain": "Liệt kê tên các file và thư mục trong thư mục hiện tại."
                  }
                ]
              },
              {
                "label": "Ubuntu → vision",
                "note": "Từ thư mục dự án, chuyển sang tài khoản vision rồi cài phụ thuộc. Thoát về root sau khi cài xong.",
                "lines": [
                  {
                    "seconds": 1273,
                    "command": "su vision",
                    "explain": "Chuyển sang tài khoản dự án và giữ thư mục làm việc hiện tại."
                  },
                  {
                    "seconds": 1273,
                    "command": "ls",
                    "copy": true,
                    "explain": "Liệt kê tên các file và thư mục trong thư mục hiện tại."
                  },
                  {
                    "seconds": 1279,
                    "command": "npm install",
                    "explain": "Tải và cài các thư viện khai báo trong package.json vào thư mục node_modules."
                  },
                  {
                    "seconds": 1295,
                    "command": "exit",
                    "explain": "Thoát phiên tài khoản dự án để quay lại tài khoản trước đó."
                  }
                ]
              },
              {
                "label": "Ubuntu · tệp dịch vụ",
                "note": "Trong tệp dịch vụ, đối chiếu tài khoản, thư mục làm việc và lệnh khởi động. Dòng ExecStart thuộc cấu hình, không chạy thêm lần nữa trong terminal.",
                "lines": [
                  {
                    "seconds": 1305,
                    "command": "vi /lib/systemd/system/vision.service",
                    "explain": "Mở tệp. Nhấn i để sửa, Esc rồi :wq để lưu và thoát hoặc :q! để bỏ thay đổi."
                  }
                ]
              },
              {
                "label": "Ubuntu · root",
                "note": "Nạp lại định nghĩa dịch vụ. Sau khi khởi động, kiểm tra trạng thái và cổng. Video có đoạn cắt ở 22:46. Lệnh restart xuất hiện sau đoạn cắt, chỉ cần dùng khi muốn khởi động lại dịch vụ.",
                "lines": [
                  {
                    "seconds": 1355,
                    "command": "systemctl daemon-reload",
                    "explain": "Cho systemd đọc lại các file dịch vụ (.service) sau khi bạn tạo hoặc sửa chúng."
                  },
                  {
                    "seconds": 1358,
                    "command": "systemctl start vision",
                    "explain": "Khởi động dịch vụ trong phiên hiện tại. Thao tác này chưa thiết lập tự khởi động khi bật máy."
                  },
                  {
                    "seconds": 1366,
                    "command": "systemctl restart vision",
                    "explain": "Dừng rồi khởi động lại dịch vụ. Trang có thể tạm gián đoạn."
                  },
                  {
                    "seconds": 1366,
                    "command": "systemctl status vision",
                    "copy": true,
                    "explain": "Xem dịch vụ đang chạy hay đã dừng, kèm vài dòng log gần nhất."
                  },
                  {
                    "seconds": 1393,
                    "command": "netstat -tlpn",
                    "copy": true,
                    "explain": "Hiển thị các cổng TCP đang lắng nghe kèm tiến trình sử dụng và địa chỉ dạng số, không gồm UDP."
                  }
                ]
              }
            ],
            "configs": [
              {
                "seconds": 1344,
                "title": "/lib/systemd/system/vision.service · phần [Service]",
                "code": "[Service]\nType=simple\nUser=vision\nRestart=on-failure\nWorkingDirectory=/projects/vision/\nExecStart=npm run start -- --port=3000",
                "note": "systemd chạy tiến trình dưới tài khoản vision, từ thư mục dự án và khởi động lại nếu tiến trình thất bại. ExecStart là một dòng trong tệp. Lúc 22:47, dịch vụ hiện active (running). Đây là máy chủ phát triển của bài lab."
              }
            ],
            "trouble": "Dịch vụ không chạy hoặc dừng ngay sau khi khởi động. Lỗi thường nằm ở đường dẫn lệnh chạy, thư mục làm việc hoặc người dùng khai báo trong tệp dịch vụ, hãy xem nhật ký của dịch vụ để biết lỗi cụ thể."
          }
        ],
        "labRecap": {
          "question": "Vì sao có thể dừng phiên serve của ToDoList, còn Vision cần tiến trình chạy liên tục?",
          "answer": "Nginx đọc trực tiếp HTML, CSS và JavaScript trong dist/ của ToDoList. Ở cách triển khai Vision trong bài, tiến trình do systemd quản lý nhận yêu cầu trên cổng 3000. Khi tiến trình dừng, cổng này không còn phục vụ ứng dụng."
        },
        "videoId": "uqNfJj6msjA",
        "videoUrl": "https://www.youtube.com/watch?v=uqNfJj6msjA",
        "captionLanguage": "vi",
        "duration": "24:07",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video."
      },
      {
        "ref": "10",
        "title": "Triển khai dự án Java Spring Boot",
        "text": "Bài triển khai backend Spring Boot có database: chuẩn bị Java/Maven, cài MariaDB, cấu hình dữ liệu rồi build và chạy JAR.",
        "points": [
          "Tìm hướng dẫn và cài toolchain Maven/Java phù hợp dự án.",
          "Cài MariaDB, kiểm tra cổng 3306 đang lắng nghe ở đâu.",
          "Tạo database và user/quyền phù hợp; tiếp theo nạp file SQL của dự án."
        ],
        "code": "# Trong dự án Maven đã kiểm tra, có Maven Wrapper\n./mvnw test package\nfind target -maxdepth 1 -name '*.jar'\njava -version\n# Khi đã viết/cài unit service trong Ubuntu lab\nsystemctl status <ten-service> --no-pager\njournalctl -u <ten-service> -n 50 --no-pager",
        "exercise": "Với backend Java lab và file SQL hợp lệ, liệt kê toolchain, cấu hình datasource, database/user cần có, cách import SQL, build JAR và kiểm tra HTTP sau khi chạy.",
        "verify": "Ứng dụng có HTTP endpoint kiểm tra, service chạy dưới user mong đợi, log đọc được sau restart.",
        "warning": "Không có source backend Java trong thư mục hiện tại; đây là bài tập cho dự án backend bạn chuẩn bị riêng.",
        "source": "https://docs.spring.io/spring-boot/how-to/deployment/installing.html",
        "quiz": {
          "question": "Vì sao dùng service manager thay vì giữ terminal mở?",
          "options": [
            "Để tự động build mọi lần thay code.",
            "Để quản lý vòng đời tiến trình và log theo cấu hình.",
            "Để không cần JVM."
          ],
          "correct": 1,
          "explanation": "systemd quản lý tiến trình; build và runtime Java vẫn cần được chuẩn bị riêng."
        },
        "id": 12,
        "chapter": 2,
        "timeline": [
          {
            "time": "2:37",
            "seconds": 157,
            "text": "Tìm hướng dẫn và cài toolchain Maven/Java phù hợp dự án."
          },
          {
            "time": "7:26",
            "seconds": 446,
            "text": "Cài MariaDB, kiểm tra cổng 3306 đang lắng nghe ở đâu."
          },
          {
            "time": "9:51",
            "seconds": 591,
            "text": "Tạo database và user/quyền phù hợp; tiếp theo nạp file SQL của dự án."
          },
          {
            "time": "12:09",
            "seconds": 729,
            "text": "Chọn database và import dữ liệu; cấu hình kết nối cho ứng dụng."
          },
          {
            "time": "14:21",
            "seconds": 861,
            "text": "Build đầu ra trong target, chạy java -jar và kiểm tra process/ứng dụng."
          }
        ],
        "videoId": "qATtJZxSo7o",
        "videoUrl": "https://www.youtube.com/watch?v=qATtJZxSo7o",
        "captionLanguage": "vi",
        "duration": "18:32",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Đưa Shoeshop từ mã nguồn đến ứng dụng Spring Boot",
        "labIntro": "Chuẩn bị shoeshop-ecommerce.zip đáng tin cậy, máy Ubuntu lab có thư mục /projects và MariaDB riêng cho bài tập. Thay USER và HOST bằng thông tin máy nhận. Tách phiên quản trị khỏi phiên chạy ứng dụng.",
        "labRecap": {
          "question": "Vì sao nên build và chạy bằng cùng tài khoản shoeshop?",
          "answer": "Nếu root tạo target và tệp log, tài khoản ứng dụng có thể không ghi được. Dùng tài khoản riêng giúp giới hạn quyền và tránh xung đột chủ sở hữu."
        },
        "lab": [
          {
            "title": "Chuyển và giải nén mã nguồn",
            "check": "Trong /projects có thư mục shoeshop thuộc tài khoản và nhóm ứng dụng.",
            "trouble": "Nếu tên thư mục sau giải nén khác video, kiểm tra cấu trúc ZIP trước khi di chuyển.",
            "blocks": [
              {
                "label": "Windows · PowerShell",
                "note": "Mở thư mục chứa ZIP. Thay cả hai vị trí USER.",
                "lines": [
                  {
                    "seconds": 42,
                    "command": "scp .\\shoeshop-ecommerce.zip USER@HOST:/home/USER",
                    "explain": "Chuyển gói dự án qua SSH vào thư mục cá nhân.",
                    "source": "terminal",
                    "review": false
                  }
                ]
              },
              {
                "label": "Ubuntu · quản trị",
                "note": "Kiểm tra trước để không ghi đè dự án đang có.",
                "lines": [
                  {
                    "seconds": 47,
                    "command": "cd /home/USER/",
                    "explain": "Đến thư mục nhận tệp.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 49,
                    "command": "ls",
                    "explain": "Tìm gói ZIP.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 53,
                    "command": "unzip shoeshop-ecommerce.zip",
                    "explain": "Giải nén tại chỗ.",
                    "source": "terminal",
                    "review": false,
                    "warning": "Chỉ mở gói tin cậy trên máy lab."
                  },
                  {
                    "seconds": 61,
                    "command": "mv shoeshop /projects/",
                    "explain": "Di chuyển dự án vào /projects.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 90,
                    "command": "ls -l /projects/",
                    "explain": "Xem quyền hiện tại.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 90,
                    "command": "adduser shoeshop",
                    "explain": "Tạo tài khoản ứng dụng riêng.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 102,
                    "command": "chown -R shoeshop. /projects/shoeshop/",
                    "explain": "Đổi chủ và nhóm theo tài khoản shoeshop.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Đối chiếu dấu chấm sau tên tài khoản và đường dẫn đệ quy."
                  },
                  {
                    "seconds": 111,
                    "command": "chmod -R 750 /projects/shoeshop/",
                    "explain": "Đặt quyền cho cây dự án.",
                    "source": "terminal",
                    "review": true,
                    "warning": "-R cũng đặt quyền thực thi trên tệp thường. Chỉ xem để đối chiếu."
                  },
                  {
                    "seconds": 114,
                    "command": "ls -l /projects/",
                    "explain": "Kiểm tra chủ, nhóm và quyền.",
                    "source": "terminal",
                    "review": false,
                    "copy": true
                  }
                ]
              }
            ]
          },
          {
            "title": "Đọc yêu cầu Java và cấu hình dữ liệu",
            "check": "Maven nhận đúng Java của dự án và bạn tìm được tệp cấu hình kết nối cơ sở dữ liệu.",
            "trouble": "Nếu Maven chọn sai Java, đối chiếu thông tin phiên bản mà Maven in với yêu cầu trong pom.xml.",
            "blocks": [
              {
                "label": "Ubuntu · thư mục dự án",
                "note": "Xác nhận yêu cầu dự án trước khi cài gói như video.",
                "lines": [
                  {
                    "seconds": 179,
                    "command": "cd /projects/shoeshop/",
                    "explain": "Mở thư mục Shoeshop.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 180,
                    "command": "ls",
                    "explain": "Tìm pom.xml.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 289,
                    "command": "vi pom.xml",
                    "explain": "Đọc phiên bản Java trong cấu hình Maven.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 304,
                    "command": "apt install openjdk-17-jdk openjdk-17-jre",
                    "explain": "Cài bộ phát triển và môi trường chạy Java 17.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Xem danh sách gói và nguồn cài đặt trước khi xác nhận."
                  },
                  {
                    "seconds": 338,
                    "command": "apt install maven",
                    "explain": "Cài Maven.",
                    "source": "terminal",
                    "review": false,
                    "warning": "Xem danh sách gói và nguồn cài đặt trước khi xác nhận."
                  },
                  {
                    "seconds": 346,
                    "command": "java -version",
                    "explain": "Đọc phiên bản Java mặc định.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 350,
                    "command": "mvn -v",
                    "explain": "Xem Maven và Java mà Maven dùng.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              },
              {
                "label": "Ubuntu · mã nguồn",
                "note": "Chỉ đọc thông số cần thiết, không chia sẻ giá trị bí mật.",
                "lines": [
                  {
                    "seconds": 409,
                    "command": "ls src/",
                    "explain": "Kiểm tra cấu trúc src.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 410,
                    "command": "ls src/main/",
                    "explain": "Tìm thư mục tài nguyên.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 413,
                    "command": "ls src/main/resources/",
                    "explain": "Xác định tên tệp thuộc tính.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 437,
                    "command": "vi src/main/resources/application.properties",
                    "explain": "Đọc cấu hình nguồn dữ liệu và cổng ứng dụng.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Giữ kín thông tin đăng nhập."
                  }
                ]
              }
            ]
          },
          {
            "title": "Chuẩn bị dịch vụ MariaDB",
            "check": "Dịch vụ lắng nghe trên địa chỉ và cổng dự kiến trong mạng lab.",
            "trouble": "Nếu dịch vụ không khởi động lại, đối chiếu tệp đã sửa với bản sao cũ trước khi tiếp tục.",
            "blocks": [
              {
                "label": "Ubuntu · quản trị",
                "note": "Chỉ thay đổi MariaDB trên máy thử riêng. Giữ giới hạn truy cập trong máy nếu ứng dụng và cơ sở dữ liệu cùng máy.",
                "lines": [
                  {
                    "seconds": 449,
                    "command": "apt install mariadb-server",
                    "explain": "Cài máy chủ MariaDB.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Xem danh sách gói và nguồn cài đặt trước khi xác nhận."
                  },
                  {
                    "seconds": 464,
                    "command": "netstat -tlpun",
                    "explain": "Xem các cổng đang lắng nghe.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 514,
                    "command": "systemctl stop mariadb",
                    "explain": "Dừng dịch vụ trước khi sửa cấu hình.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Làm gián đoạn kết nối hiện tại."
                  },
                  {
                    "seconds": 516,
                    "command": "ls /etc/mysql/",
                    "explain": "Tìm thư mục cấu hình.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 524,
                    "command": "ls /etc/mysql/mariadb.conf.d/",
                    "explain": "Xem các tệp cấu hình máy chủ.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 542,
                    "command": "vi /etc/mysql/mariadb.conf.d/50-server.cnf",
                    "explain": "Mở tệp máy chủ để đối chiếu thiết lập mạng.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Không mở dịch vụ ra Internet."
                  },
                  {
                    "seconds": 560,
                    "command": "systemctl restart mariadb",
                    "explain": "Khởi động lại dịch vụ sau khi sửa.",
                    "source": "terminal",
                    "review": false,
                    "warning": "Chỉ thao tác trên máy lab."
                  },
                  {
                    "seconds": 562,
                    "command": "netstat -tlpun",
                    "explain": "Kiểm tra lại cổng và địa chỉ lắng nghe.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              }
            ]
          },
          {
            "title": "Tạo và nhập dữ liệu mẫu",
            "check": "Danh sách bảng trong shoeshop thay đổi sau khi nhập tập tin SQL.",
            "trouble": "Nếu ứng dụng không kết nối được, kiểm tra tên cơ sở dữ liệu, máy nguồn được phép và quyền của tài khoản ứng dụng.",
            "blocks": [
              {
                "label": "Ubuntu → MariaDB · quản trị",
                "note": "Phân biệt dòng lệnh hệ điều hành với dấu nhắc SQL. Cần tài khoản shoeshop được cấp quyền phù hợp từ máy ứng dụng trước phần nhập dữ liệu. Bản mẫu lược bỏ đoạn cấp quyền rộng.",
                "lines": [
                  {
                    "seconds": 590,
                    "command": "mysql -u root",
                    "explain": "Mở phiên quản trị MariaDB tại máy chủ.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 597,
                    "command": "show databases;",
                    "explain": "Liệt kê các cơ sở dữ liệu hiện có.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 607,
                    "command": "create database shoeshop;",
                    "explain": "Tạo cơ sở dữ liệu rỗng cho dự án.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Chỉ dùng khi chưa có dữ liệu cùng tên."
                  },
                  {
                    "seconds": 690,
                    "command": "exit",
                    "explain": "Thoát trình khách MariaDB sau khi chuẩn bị tài khoản.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              },
              {
                "label": "Ubuntu → MariaDB · shoeshop",
                "note": "Dùng HOST là máy MariaDB lab, nhập mật khẩu khi được hỏi.",
                "lines": [
                  {
                    "seconds": 710,
                    "command": "mysql -h HOST -P 3306 -u shoeshop -p",
                    "explain": "-h chọn máy, -P chọn cổng và -p yêu cầu mật khẩu.",
                    "source": "terminal",
                    "review": false
                  },
                  {
                    "seconds": 729,
                    "command": "show databases;",
                    "explain": "Xem các cơ sở dữ liệu tài khoản có thể truy cập.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 743,
                    "command": "use shoeshop;",
                    "explain": "Chọn shoeshop cho phiên hiện tại.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 750,
                    "command": "show tables;",
                    "explain": "Kiểm tra các bảng trước khi nhập.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 772,
                    "command": "source /projects/shoeshop/shoe_shopdb.sql",
                    "explain": "Yêu cầu trình khách đọc và thực hiện các câu SQL trong tệp.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Xem trước tệp. Chỉ nhập vào cơ sở dữ liệu thử trống."
                  },
                  {
                    "seconds": 779,
                    "command": "show tables;",
                    "explain": "Kiểm tra tên các bảng đã tạo.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              }
            ]
          },
          {
            "title": "Build và chạy thử JAR",
            "check": "Trong target có tệp JAR khớp với tên dùng để chạy. Nhật ký cho biết ứng dụng có kết nối được MariaDB hay không.",
            "trouble": "Nếu Java không tìm thấy JAR, đối chiếu chữ hoa, chữ thường và phiên bản thực tế trong target.",
            "blocks": [
              {
                "label": "Ubuntu · thư mục dự án",
                "note": "Rời trình khách SQL. Theo dõi phần cấu hình từ 13:35. Dùng tài khoản ứng dụng cho các bước build và chạy, không chạy dự án dưới quyền root.",
                "lines": [
                  {
                    "seconds": 815,
                    "command": "vi src/main/resources/application.properties",
                    "explain": "Cập nhật kết nối MariaDB theo máy lab.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Không đưa mật khẩu vào Git."
                  },
                  {
                    "seconds": 835,
                    "command": "mvn install --help",
                    "explain": "Xem trợ giúp dòng lệnh Maven.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 848,
                    "command": "mvn install -DskipTests=true",
                    "explain": "Build và cài gói vào kho Maven cục bộ.",
                    "source": "terminal",
                    "review": true,
                    "warning": "-DskipTests=true bỏ qua chạy kiểm thử."
                  },
                  {
                    "seconds": 877,
                    "command": "ls target/",
                    "explain": "Xác nhận tên tệp JAR.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 891,
                    "command": "java -jar target/shoe-ShopingCart-0.0.1-SNAPSHOT.jar",
                    "explain": "Khởi chạy JAR ở tiền cảnh để đọc log.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Chỉ chạy mã tin cậy. Dừng phiên thử trước khi mở bản khác."
                  }
                ]
              }
            ]
          },
          {
            "title": "Kiểm tra tiến trình nền và quyền ghi log",
            "check": "Ứng dụng chạy dưới tài khoản shoeshop, có một tiến trình phục vụ và tài khoản này ghi được nohup.out.",
            "trouble": "Nếu lỗi ghi target hoặc log, kiểm tra chủ sở hữu. Dừng bản cũ trước khi chạy lại để tránh trùng cổng.",
            "blocks": [
              {
                "label": "Ubuntu · đối chiếu lần chạy đầu",
                "note": "Quan sát cách video tìm tiến trình. Không dùng PID trong video trên máy của bạn.",
                "lines": [
                  {
                    "seconds": 958,
                    "command": "nohup java -jar target/shoe-ShopingCart-0.0.1-SNAPSHOT.jar 2>&1 &",
                    "explain": "nohup giữ tiến trình khi ngắt phiên, 2>&1 gộp lỗi vào đầu ra, & chạy nền.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Chỉ xem lần chạy đầu, tránh chạy hai bản."
                  },
                  {
                    "seconds": 1003,
                    "command": "ps -ef| grep shoe",
                    "explain": "Lọc tiến trình có chữ shoe. Kết quả có thể gồm chính dòng grep.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Không chia sẻ tham số riêng tư."
                  },
                  {
                    "seconds": 1037,
                    "command": "su shoeshop",
                    "explain": "Chuyển sang tài khoản ứng dụng.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 1043,
                    "command": "ls -l",
                    "explain": "Đọc quyền của tệp và thư mục build.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 1058,
                    "command": "exit",
                    "explain": "Trở về phiên trước.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              },
              {
                "label": "Ubuntu · tài khoản ứng dụng",
                "note": "Bắt đầu khi tiến trình cũ đã dừng, thư mục làm việc sạch và thuộc quyền ghi của shoeshop.",
                "lines": [
                  {
                    "seconds": 1065,
                    "command": "su shoeshop",
                    "explain": "Dùng tài khoản riêng của dự án.",
                    "source": "terminal",
                    "review": false,
                    "copy": false
                  },
                  {
                    "seconds": 1069,
                    "command": "mvn install -DskipTests=true",
                    "explain": "Tạo lại JAR bằng tài khoản ứng dụng.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Bước này bỏ qua kiểm thử."
                  },
                  {
                    "seconds": 1079,
                    "command": "nohup java -jar target/shoe-ShopingCart-0.0.1-SNAPSHOT.jar 2>&1 &",
                    "explain": "Chạy bản vừa build ở nền.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Kiểm tra tên JAR và cổng trước khi chạy."
                  },
                  {
                    "seconds": 1086,
                    "command": "ls",
                    "explain": "Tìm tệp log trong thư mục làm việc.",
                    "source": "terminal",
                    "review": false,
                    "copy": true
                  },
                  {
                    "seconds": 1090,
                    "command": "tail -f nohup.out",
                    "explain": "Theo dõi dòng mới. Ctrl+C dừng theo dõi log, ứng dụng nền vẫn chạy.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              }
            ]
          }
        ]
      }
    ],
    "id": 2
  },
  {
    "title": "Git",
    "en": "Version Control",
    "intro": "Theo dõi thay đổi, làm việc qua branch và phối hợp bằng merge request. Phần này giúp bạn giữ lịch sử mã nguồn rõ ràng và tránh commit nhầm dữ liệu hoặc repository lồng nhau.",
    "goals": [
      "Hiểu working tree, staging area và commit.",
      "Tổ chức GitLab và quyền truy cập repository.",
      "Thực hành branch, merge và xử lý conflict."
    ],
    "lessons": [
      {
        "ref": "11",
        "title": "Kiến thức nền tảng Git",
        "text": "Tác giả dùng ví dụ cộng tác tài liệu để giải thích Git local/remote và việc quản lý phiên bản. Bài phân biệt các môi trường phát triển, staging, production với các khu vực bên trong Git local.",
        "points": [
          "Git workflow là phần cần nắm rõ để triển khai quy trình.",
          "Ví dụ nhóm góp ý, kiểm tra nội bộ rồi hoàn thiện bản đưa tới người dùng.",
          "Ba môi trường: development, staging và production."
        ],
        "code": "# Trong thư mục lab trống, không phải bên trong repo khác\nmkdir git-lab\ncd git-lab\ngit init\nprintf 'Hello DevOps\\n' > README.md\ngit add README.md\ngit diff --cached\ngit commit -m \"Add lab introduction\"",
        "exercise": "Tạo commit đầu, sửa README rồi xem git diff trước và sau git add.",
        "verify": "Giải thích được khác biệt giữa thay đổi chưa stage và commit hiện tại.",
        "warning": "Kiểm tra git rev-parse --show-toplevel trước khi git init trong một thư mục thuộc dự án khác.",
        "source": "https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F",
        "quiz": {
          "question": "git commit thông thường ghi nội dung nào?",
          "options": [
            "Toàn bộ file trên ổ cứng.",
            "Snapshot trong staging area.",
            "Chỉ các file có đuôi .js."
          ],
          "correct": 1,
          "explanation": "git add chuẩn bị snapshot; git commit lưu snapshot đó vào lịch sử."
        },
        "id": 13,
        "chapter": 3,
        "timeline": [
          {
            "time": "0:42",
            "seconds": 42,
            "text": "Git workflow là phần cần nắm rõ để triển khai quy trình."
          },
          {
            "time": "0:52",
            "seconds": 52,
            "text": "Ví dụ nhóm góp ý, kiểm tra nội bộ rồi hoàn thiện bản đưa tới người dùng."
          },
          {
            "time": "2:02",
            "seconds": 122,
            "text": "Ba môi trường: development, staging và production."
          },
          {
            "time": "3:15",
            "seconds": 195,
            "text": "Local/remote; trong local có working directory, staging area và local repository."
          }
        ],
        "videoId": "xxqwvdx6FFE",
        "videoUrl": "https://www.youtube.com/watch?v=xxqwvdx6FFE",
        "captionLanguage": "vi",
        "duration": "4:32",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video."
      },
      {
        "ref": "12",
        "title": "Cài đặt GitLab Server",
        "text": "Video clone một server từ template, thiết lập lại môi trường rồi cài GitLab nội bộ. Phần tiếp theo đi qua hostname, cấu hình truy cập và thiết lập quản trị ban đầu.",
        "points": [
          "Khởi động server clone và thiết lập lại thông tin/IP cho máy mới.",
          "Tìm hướng dẫn GitLab phù hợp Ubuntu và thực hiện cài đặt.",
          "Chỉnh external URL trong /etc/gitlab/gitlab.rb."
        ],
        "code": "# Trên Ubuntu lab dự định chạy GitLab\ncat /etc/os-release\nfree -h\ndf -h\nss -lnt\n# Sau khi cài Linux package theo tài liệu chính thức\nsudo gitlab-ctl status",
        "exercise": "Lập kế hoạch hostname, IP, port, dung lượng, TLS và vị trí backup. Chọn đúng hướng dẫn cài cho OS; không chạy installer trên máy cá nhân.",
        "verify": "Đăng nhập được GitLab lab, tạo project thử và phân biệt server/runner.",
        "warning": "Đổi external_url hoặc firewall có thể ảnh hưởng clone/push. Sao lưu trước khi nâng cấp hoặc đổi cấu hình lớn.",
        "source": "https://docs.gitlab.com/install/package/",
        "quiz": {
          "question": "Runner có nhiệm vụ gì?",
          "options": [
            "Thực thi job CI/CD.",
            "Luôn là nơi lưu mọi commit thay cho GitLab.",
            "Cung cấp DNS cho cả mạng."
          ],
          "correct": 0,
          "explanation": "GitLab lập lịch job; runner nhận và thực thi job trong executor đã cấu hình."
        },
        "id": 14,
        "chapter": 3,
        "timeline": [
          {
            "time": "1:41",
            "seconds": 101,
            "text": "Khởi động server clone và thiết lập lại thông tin/IP cho máy mới."
          },
          {
            "time": "3:41",
            "seconds": 221,
            "text": "Tìm hướng dẫn GitLab phù hợp Ubuntu và thực hiện cài đặt."
          },
          {
            "time": "7:04",
            "seconds": 424,
            "text": "Chỉnh external URL trong /etc/gitlab/gitlab.rb."
          },
          {
            "time": "8:47",
            "seconds": 527,
            "text": "Sao lưu/chỉnh hosts để máy cá nhân và các server phân giải hostname GitLab."
          },
          {
            "time": "10:58",
            "seconds": 658,
            "text": "Thiết lập đăng ký, Auto DevOps và user; thử đăng nhập bằng tài khoản vừa tạo."
          }
        ],
        "videoId": "Q6C5CoUxMuQ",
        "videoUrl": "https://www.youtube.com/watch?v=Q6C5CoUxMuQ",
        "captionLanguage": "vi",
        "duration": "14:06",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Chuẩn bị máy GitLab nội bộ và kiểm tra cấu hình",
        "labIntro": "Dùng bản clone Ubuntu cô lập và một IP riêng cho GitLab. USER là tài khoản quản trị lab, HOST là địa chỉ mới. Phần cài đặt trong video dùng phiên bản cũ nên chỉ đối chiếu. Phần cấu hình cần máy đã có GitLab.",
        "labRecap": {
          "question": "Vì sao SSH được bằng IP nhưng trình duyệt vẫn không mở được tên GitLab?",
          "answer": "Máy chạy trình duyệt cần phân giải tên GitLab về IP đúng và truy cập được cổng của URL đã cấu hình. Sửa hosts trên máy chủ không tự cập nhật máy cá nhân."
        },
        "lab": [
          {
            "title": "Tách IP của bản clone khỏi máy mẫu",
            "check": "Địa chỉ của máy mới khác máy mẫu và có thể kết nối lại sau khi khởi động.",
            "trouble": "Nếu mất kết nối, dùng console để xác nhận tên card mạng và địa chỉ trong Netplan.",
            "blocks": [
              {
                "label": "Ubuntu · console máy ảo",
                "note": "Ghi lại cấu hình hiện tại và dùng IP được cấp riêng cho máy GitLab.",
                "lines": [
                  {
                    "seconds": 143,
                    "command": "sudo -i",
                    "explain": "Mở phiên quản trị.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Quyền root cho phép sửa toàn bộ máy. Chỉ dùng trên máy lab."
                  },
                  {
                    "seconds": 151,
                    "command": "vi /etc/netplan/00-installer-config.yaml",
                    "explain": "Chỉnh thiết lập địa chỉ tĩnh trong tệp YAML.",
                    "source": "terminal",
                    "review": false,
                    "warning": "Đổi IP có thể ngắt SSH. Giữ cửa sổ console máy ảo để khôi phục."
                  },
                  {
                    "seconds": 167,
                    "command": "netplan apply",
                    "explain": "Áp dụng cấu hình.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Đổi IP có thể ngắt SSH. Giữ cửa sổ console máy ảo để khôi phục."
                  },
                  {
                    "seconds": 171,
                    "command": "ip a",
                    "explain": "Đọc địa chỉ trên card mạng.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 192,
                    "command": "reboot",
                    "explain": "Khởi động lại máy lab.",
                    "source": "terminal",
                    "review": false,
                    "warning": "Máy sẽ ngắt kết nối và dừng các dịch vụ đang chạy."
                  }
                ]
              },
              {
                "label": "Máy cá nhân → Ubuntu",
                "note": "Thay USER và HOST, xác nhận đúng máy trước khi tiếp tục.",
                "lines": [
                  {
                    "seconds": 202,
                    "command": "ssh USER@HOST",
                    "explain": "Kết nối IP mới bằng SSH.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 213,
                    "command": "sudo -i",
                    "explain": "Mở phiên quản trị cho phần cấu hình.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Quyền root cho phép sửa toàn bộ máy. Chỉ dùng trên máy lab."
                  }
                ]
              }
            ]
          },
          {
            "title": "Nhận diện phiên bản GitLab trong video",
            "check": "Bạn chỉ ra được tên gói và phiên bản mà giảng viên sử dụng.",
            "trouble": "Nếu kho không còn phiên bản này, dừng tại đây và dùng máy lab đã cài GitLab phù hợp.",
            "blocks": [
              {
                "label": "Ubuntu · chỉ xem video",
                "note": "Từ 05:23 video thêm nguồn gói. Bản mẫu bỏ thao tác chuyển trực tiếp tập lệnh tải từ mạng sang shell quyền cao.",
                "lines": [
                  {
                    "seconds": 340,
                    "command": "sudo apt-get install gitlab-ee=14.4.1-ee.0",
                    "explain": "Dấu = cố định phiên bản của gói gitlab-ee.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Chỉ để nhận diện bản cũ trong video. Không dùng cho máy triển khai mới."
                  }
                ]
              }
            ]
          },
          {
            "title": "Đồng bộ tên truy cập và cấu hình GitLab",
            "check": "Từ máy cá nhân, tên GitLab trỏ đúng máy lab và trang đăng nhập mở ở URL đã cấu hình.",
            "trouble": "Nếu trang chuyển hướng sai, so sánh giao thức và tên trong external_url với URL bạn mở.",
            "blocks": [
              {
                "label": "Ubuntu · GitLab đã cài đặt",
                "note": "Sao lưu tệp trước khi sửa. Lệnh vi chỉ mở tệp, xem video tại mốc tương ứng để đối chiếu nội dung bên trong.",
                "lines": [
                  {
                    "seconds": 389,
                    "command": "vi /etc/hosts",
                    "explain": "Kiểm tra ánh xạ tên máy và IP trên máy chủ.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Không thay các mục hệ thống ngoài phạm vi lab."
                  },
                  {
                    "seconds": 437,
                    "command": "vi /etc/gitlab/gitlab.rb",
                    "explain": "Kiểm tra địa chỉ external_url trong cấu hình GitLab.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Không công khai giá trị bí mật trong tệp."
                  },
                  {
                    "seconds": 469,
                    "command": "gitlab-ctl reconfigure",
                    "explain": "Áp dụng lại cấu hình dịch vụ GitLab.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Có thể làm gián đoạn các dịch vụ trên máy."
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "ref": "13",
        "title": "Những lệnh Git thông dụng",
        "text": "Bài thực hành trên GitLab server vừa dựng: tạo group/project, đưa source lên Git và cập nhật giữa local với remote. Tác giả dành riêng một đoạn cho cách viết commit dễ hiểu.",
        "points": [
          "Tạo group/project và đặt phạm vi truy cập.",
          "Clone repository, chọn main, thêm README và thực hiện add/commit/push.",
          "Đưa source dự án vào working directory đã clone."
        ],
        "code": "git status\ngit diff\ngit log --oneline -5\ngit remote -v\ngit fetch origin\n# Sau khi đã kiểm tra thay đổi\ngit add README.md\ngit commit -m \"Update lab instructions\"\ngit push origin main",
        "exercise": "Đổi README trong repo lab, kiểm tra diff và push. Mở giao diện GitLab/GitHub để xác nhận cùng commit SHA.",
        "verify": "Local và remote có commit mong đợi; không lẫn commit chưa push với phiên bản đang deploy.",
        "warning": "Không dùng reset --hard hoặc force push để chữa lỗi chưa hiểu vì có thể mất thay đổi/lịch sử.",
        "source": "https://git-scm.com/docs",
        "quiz": {
          "question": "git push có tự triển khai ứng dụng không?",
          "options": [
            "Luôn có.",
            "Chỉ khi hệ thống đã cấu hình trigger/pipeline triển khai tương ứng.",
            "Không bao giờ có thể."
          ],
          "correct": 1,
          "explanation": "Push đồng bộ commit; tự động triển khai cần webhook, CI/CD hoặc cơ chế khác được cấu hình."
        },
        "id": 15,
        "chapter": 3,
        "timeline": [
          {
            "time": "1:11",
            "seconds": 71,
            "text": "Tạo group/project và đặt phạm vi truy cập."
          },
          {
            "time": "2:33",
            "seconds": 153,
            "text": "Clone repository, chọn main, thêm README và thực hiện add/commit/push."
          },
          {
            "time": "4:05",
            "seconds": 245,
            "text": "Đưa source dự án vào working directory đã clone."
          },
          {
            "time": "5:40",
            "seconds": 340,
            "text": "Commit rõ ý định, dùng dạng type(scope): description trong phần minh họa."
          },
          {
            "time": "9:32",
            "seconds": 572,
            "text": "Sửa README trên giao diện, sau đó git pull để cập nhật về local."
          }
        ],
        "videoId": "-IIdRLH9vR4",
        "videoUrl": "https://www.youtube.com/watch?v=-IIdRLH9vR4",
        "captionLanguage": "en-US",
        "duration": "10:39",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Từ dự án Shoeshop đến commit đầu tiên trên GitLab",
        "labIntro": "Tạo một kho thử nghiệm trống trong nhóm shoeshop. Chuẩn bị thư mục làm việc có quyền ghi. USER và GIT_HOST là tên thay thế. Giá trị [REDACTED] đã được che.",
        "labRecap": {
          "question": "Vì sao cần xem git status cả trước và sau git add?",
          "answer": "Lần đầu cho biết thay đổi trong thư mục làm việc. Lần sau giúp kiểm tra tệp nào sẽ đi vào commit và phát hiện tệp còn thiếu hoặc không nên chia sẻ."
        },
        "lab": [
          {
            "title": "Chuẩn bị danh tính và lấy kho về máy",
            "check": "Bạn ở trong thư mục shoeshop của đúng kho GitLab.",
            "trouble": "Nếu clone thất bại, kiểm tra URL mà GitLab cung cấp và quyền đọc dự án.",
            "blocks": [
              {
                "label": "Ubuntu · môi trường thử riêng",
                "note": "Máy trong video sử dụng /data. Nếu thư mục đã có, xác nhận quyền và tránh ghi vào dữ liệu của người khác.",
                "lines": [
                  {
                    "seconds": 186,
                    "command": "mkdir /data",
                    "explain": "Tạo thư mục làm việc ở cấp gốc.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Cần quyền tạo thư mục tại vị trí này."
                  },
                  {
                    "seconds": 189,
                    "command": "cd /data",
                    "explain": "Vào thư mục làm việc.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 192,
                    "command": "git config --global user.name \"[REDACTED]\"",
                    "explain": "Đặt tên tác giả commit, đã che giá trị gốc.",
                    "source": "terminal",
                    "review": true,
                    "warning": "--global ảnh hưởng mọi kho của tài khoản."
                  },
                  {
                    "seconds": 203,
                    "command": "git config --global user.email \"[REDACTED]\"",
                    "explain": "Đặt email tác giả, đã che giá trị gốc.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Email có thể được ghi vào lịch sử commit."
                  },
                  {
                    "seconds": 216,
                    "command": "git clone http://GIT_HOST/shoeshop/shoeshop.git",
                    "explain": "Tạo bản sao cục bộ của kho GitLab.",
                    "source": "terminal",
                    "review": true,
                    "warning": "URL HTTP dùng để đối chiếu. Dùng URL HTTPS hoặc SSH do máy GitLab của bạn cấp."
                  },
                  {
                    "seconds": 224,
                    "command": "ls",
                    "explain": "Tìm thư mục vừa clone.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 232,
                    "command": "cd shoeshop",
                    "explain": "Vào kho làm việc.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 234,
                    "command": "ls",
                    "explain": "Xem nội dung hiện tại.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              }
            ]
          },
          {
            "title": "Kiểm tra mã nguồn và chọn nhánh",
            "check": "Trạng thái Git cho thấy nhánh main và đúng tập tệp dự kiến thêm vào.",
            "trouble": "Nếu main đã tồn tại, không tạo lại nhánh. Kiểm tra bạn đang ở đúng kho trước khi thêm tệp.",
            "blocks": [
              {
                "label": "Ubuntu · chuẩn bị mã nguồn",
                "note": "Chỉ dùng bản sao thử nghiệm. Loại bỏ mật khẩu, tệp môi trường và dữ liệu riêng trước khi đưa mã vào kho.",
                "lines": [
                  {
                    "seconds": 261,
                    "command": "cd /home/USER/",
                    "explain": "Đến thư mục cá nhân chứa bản nguồn.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 265,
                    "command": "ls",
                    "explain": "Kiểm tra thư mục nguồn.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 267,
                    "command": "cp -rf shoeshop/* /data/shoeshop/",
                    "explain": "Sao chép đệ quy vào kho. Dấu * thường bỏ qua tên bắt đầu bằng dấu chấm.",
                    "source": "terminal",
                    "review": true,
                    "warning": "-f có thể ghi đè tệp đích. Chỉ quan sát nếu kho đã có nội dung."
                  },
                  {
                    "seconds": 274,
                    "command": "cd /data/shoeshop/",
                    "explain": "Quay lại kho đích.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 277,
                    "command": "ls",
                    "explain": "Kiểm tra danh sách tệp.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 285,
                    "command": "git status",
                    "explain": "Xem nhánh hiện tại và thay đổi chưa được theo dõi.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 303,
                    "command": "git checkout -b main",
                    "explain": "Tạo và chuyển sang nhánh main nếu chưa tồn tại.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 308,
                    "command": "git status",
                    "explain": "Xác nhận tên nhánh.",
                    "source": "terminal",
                    "review": true
                  }
                ]
              }
            ]
          },
          {
            "title": "Chọn nội dung và tạo commit",
            "check": "Danh sách đã chọn chỉ có tệp cần chia sẻ. Sau khi commit, thay đổi nằm trong lịch sử cục bộ.",
            "trouble": "Nếu thấy tệp bí mật trong phần đã chọn, dừng lại để loại bỏ trước khi commit.",
            "blocks": [
              {
                "label": "Ubuntu · kho Git",
                "note": "Xem lại nội dung ngay cả khi kho đích còn trống.",
                "lines": [
                  {
                    "seconds": 323,
                    "command": "git add .",
                    "explain": "Đưa thay đổi dưới thư mục hiện tại vào vùng chuẩn bị commit.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Có thể chọn cả tệp ngoài ý muốn."
                  },
                  {
                    "seconds": 336,
                    "command": "git status",
                    "explain": "Kiểm tra danh sách đã chọn.",
                    "source": "terminal",
                    "review": true
                  },
                  {
                    "seconds": 430,
                    "command": "git commit -m \"feat(project): create base project\"",
                    "explain": "Ghi commit với loại feat, phạm vi project và mô tả thay đổi.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Xác nhận không có thông tin bí mật."
                  }
                ]
              }
            ]
          },
          {
            "title": "Đồng bộ với GitLab",
            "check": "Trên GitLab, nhánh main hiển thị đúng commit và thư mục dự án.",
            "trouble": "Nếu máy chủ từ chối push, kiểm tra quyền nhánh và lịch sử remote. Không ép ghi đè để bỏ qua xung đột.",
            "blocks": [
              {
                "label": "Ubuntu · kho thử nghiệm riêng",
                "note": "Đã lược bỏ thao tác ép đẩy trong video. Chỉ đưa nội dung được phép chia sẻ lên kho thử đã xác nhận.",
                "lines": [
                  {
                    "seconds": 481,
                    "command": "git push --set-upstream origin main",
                    "explain": "Đẩy main lên origin và đặt nhánh theo dõi.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Thao tác này gửi commit lên máy chủ."
                  },
                  {
                    "seconds": 625,
                    "command": "git pull",
                    "explain": "Lấy và tích hợp thay đổi từ nhánh theo dõi.",
                    "source": "terminal",
                    "review": true,
                    "warning": "Kiểm tra thay đổi cục bộ trước khi đồng bộ."
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "ref": "14",
        "title": "Triển khai Git workflow",
        "text": "Video tổ chức branch và quyền để kiểm soát đường đi thay đổi trước khi phát hành. Tên branch có thể khác giữa doanh nghiệp; mục tiêu là hiểu luồng phát triển, kiểm tra và đưa tới người dùng.",
        "points": [
          "Luồng từ develop qua nhánh release/staging rồi tới production.",
          "Tạo develop từ main và tạo feature branch từ develop.",
          "Minh họa hoàn thành tính năng rồi tích hợp thay đổi."
        ],
        "code": "git switch -c feature/lab-notes\n# Sửa README trong branch này\ngit add README.md\ngit commit -m \"Document deployment checks\"\ngit push -u origin feature/lab-notes\n# Tạo merge request trên giao diện rồi review diff",
        "exercise": "Trong repo dùng để học, tạo hai branch sửa cùng một dòng rồi merge để quan sát conflict. Giải quyết và kiểm tra nội dung cuối.",
        "verify": "git status sạch sau commit giải quyết; nội dung giữ đúng ý định hai thay đổi.",
        "warning": "Không commit thư mục chứa .git khác nếu không chủ ý dùng submodule; website tĩnh chỉ cần các file nguồn thông thường.",
        "source": "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging",
        "quiz": {
          "question": "Xóa marker conflict rồi commit có đủ bảo đảm đúng không?",
          "options": [
            "Có, Git hiểu mọi ý định.",
            "Chưa, phải kiểm tra nội dung và chạy kiểm tra phù hợp.",
            "Chỉ cần đổi tên file."
          ],
          "correct": 1,
          "explanation": "Git xử lý cấu trúc lịch sử; tính đúng của nội dung sau kết hợp vẫn cần con người và kiểm tra."
        },
        "id": 16,
        "chapter": 3,
        "timeline": [
          {
            "time": "1:45",
            "seconds": 105,
            "text": "Luồng từ develop qua nhánh release/staging rồi tới production."
          },
          {
            "time": "3:24",
            "seconds": 204,
            "text": "Tạo develop từ main và tạo feature branch từ develop."
          },
          {
            "time": "5:40",
            "seconds": 340,
            "text": "Minh họa hoàn thành tính năng rồi tích hợp thay đổi."
          },
          {
            "time": "7:43",
            "seconds": 463,
            "text": "Đặt default branch, protected branches và người được push/merge."
          },
          {
            "time": "13:10",
            "seconds": 790,
            "text": "Đánh tag để đánh dấu phiên bản/chức năng đã phát hành."
          }
        ],
        "videoId": "Y7WzTPaWbCk",
        "videoUrl": "https://www.youtube.com/watch?v=Y7WzTPaWbCk",
        "captionLanguage": "en-US",
        "duration": "14:29",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Quy trình nhánh GitLab cho nhóm nhỏ",
        "labIntro": "Dùng một dự án GitLab thử nghiệm mà bạn có quyền quản lý nhánh. Theo dõi một thay đổi từ nhánh tính năng tới phiên bản phát hành.",
        "labRecap": {
          "question": "Nên tổ chức nhánh thế nào để vừa an toàn vừa không chậm?",
          "answer": "Tách nhánh tính năng từ develop, tích hợp qua bước duyệt rồi giới hạn quyền cập nhật nhánh phát hành."
        },
        "lab": [
          {
            "title": "Tạo nhánh develop và feature",
            "check": "Trang Branches hiển thị develop và nhánh feature tạo từ develop.",
            "trouble": "Nếu tách sai nhánh, so sánh commit gốc và giữ lại thay đổi trước khi tạo nhánh đúng.",
            "blocks": [
              {
                "label": "GitLab",
                "at": 105,
                "note": "Xác định nhánh tích hợp, nhánh kiểm thử và nhánh phát hành trong dự án lab.",
                "lines": []
              },
              {
                "label": "GitLab",
                "at": 204,
                "note": "Trong Branches, tạo develop từ main. Chọn develop làm điểm bắt đầu khi tạo nhánh tính năng.",
                "lines": []
              }
            ]
          },
          {
            "title": "Merge request và bảo vệ nhánh",
            "check": "Kiểm tra nhánh mặc định và danh sách vai trò được phép push hoặc merge vào từng nhánh được bảo vệ.",
            "trouble": "Nếu không merge được, kiểm tra quyền Maintainer và xung đột mã.",
            "blocks": [
              {
                "label": "GitLab",
                "at": 340,
                "note": "Tạo một thay đổi nhỏ trên nhánh tính năng. Kiểm tra nhánh đích và phần thay đổi trước khi tích hợp vào develop.",
                "lines": []
              },
              {
                "label": "GitLab",
                "at": 463,
                "note": "Trong phần cài đặt repository, đối chiếu Default branch và Protected branches. So sánh vai trò được push trực tiếp với vai trò được merge.",
                "lines": []
              }
            ]
          },
          {
            "title": "Gắn tag phát hành",
            "check": "Trang Tags hiển thị phiên bản mới trỏ đúng commit trên main.",
            "trouble": "Nếu tag trỏ sai commit, kiểm tra lại lịch sử và thống nhất cách sửa với nhóm trước khi thay đổi tag đã chia sẻ.",
            "blocks": [
              {
                "label": "GitLab",
                "at": 790,
                "note": "Trong Tags, chọn đúng commit đã kiểm thử để gắn nhãn phiên bản. Xem lại mã commit từ trang chi tiết tag.",
                "lines": []
              }
            ]
          }
        ]
      }
    ],
    "id": 3
  },
  {
    "title": "CI/CD",
    "en": "Continuous Integration & Delivery",
    "intro": "Chuyển quy trình thủ công thành pipeline có đầu vào và đầu ra rõ ràng. Bạn sẽ phân biệt kiểm tra mã, đóng gói artifact và triển khai tự động hoặc qua bước duyệt.",
    "goals": [
      "Phân biệt integration, delivery và deployment.",
      "Đọc cấu trúc job, stage, runner và artifact.",
      "Tách quyền triển khai khỏi mã nguồn không tin cậy."
    ],
    "lessons": [
      {
        "ref": "15",
        "title": "CI/CD là gì? CI/CD để làm gì?",
        "text": "Bài xuất phát từ khó khăn triển khai thủ công nhiều dự án rồi giải thích CI, Continuous Deployment và Continuous Delivery. Tác giả nhấn mạnh chọn quy trình theo quy mô và nhu cầu thay vì có một mẫu đúng cho mọi nơi.",
        "points": [
          "Triển khai nhiều source/service thủ công làm tăng thời gian và nguy cơ gõ sai.",
          "Tự động hóa các bước kiểm tra/tích hợp trước khi tới triển khai.",
          "Deployment tự động và Delivery có bước chủ động xác nhận."
        ],
        "code": "# Thử job đơn giản trong môi trường Node phù hợp của frontend lab\nnode --version\nnpm --version\n# Nếu đã có package-lock hợp lệ\nnpm ci\nnpm run build\ntest -f dist/index.html",
        "exercise": "Viết sơ đồ pipeline frontend: checkout → dependency → test/check phù hợp → build → publish artifact → deploy → smoke test.",
        "verify": "Mỗi bước có lệnh, đầu ra và cách báo lỗi. Pipeline dừng khi kiểm tra quan trọng thất bại.",
        "warning": "Không dùng một test luôn trả thành công để làm đẹp pipeline. Ghi rõ kiểm tra nào dự án thực sự có.",
        "source": "https://docs.gitlab.com/ci/",
        "quiz": {
          "question": "Artifact và cache khác nhau thế nào?",
          "options": [
            "Artifact trao đầu ra; cache giúp tái sử dụng dữ liệu để tăng tốc.",
            "Hai tên gọi giống hệt nhau.",
            "Cache luôn là bản release chính thức."
          ],
          "correct": 0,
          "explanation": "Các job sau cần đầu ra build nên dùng artifact theo cơ chế pipeline, không phụ thuộc cache tình cờ còn tồn tại."
        },
        "id": 17,
        "chapter": 4,
        "timeline": [
          {
            "time": "1:02",
            "seconds": 62,
            "text": "Triển khai nhiều source/service thủ công làm tăng thời gian và nguy cơ gõ sai."
          },
          {
            "time": "3:28",
            "seconds": 208,
            "text": "Tự động hóa các bước kiểm tra/tích hợp trước khi tới triển khai."
          },
          {
            "time": "4:32",
            "seconds": 272,
            "text": "Deployment tự động và Delivery có bước chủ động xác nhận."
          },
          {
            "time": "5:29",
            "seconds": 329,
            "text": "Series minh họa bằng GitLab CI/CD và Jenkins, hướng tới hiểu lý do chọn công cụ."
          }
        ],
        "videoId": "olJZtO1jiuk",
        "videoUrl": "https://www.youtube.com/watch?v=olJZtO1jiuk",
        "captionLanguage": "vi",
        "duration": "8:28",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video."
      },
      {
        "ref": "16",
        "title": "GitLab CI/CD (Continuous Deployment)",
        "text": "Bài dùng Shell executor trên lab server để tự động hóa việc triển khai backend đã chạy thủ công trước đó. Quy trình chính gồm build, deploy và check log.",
        "points": [
          "Phân biệt Shell executor chạy trên server với executor tạo môi trường container.",
          "Kết nối runner vào project; đọc tags và phạm vi nhận job.",
          "Khai báo build, deploy, check log trong .gitlab-ci.yml."
        ],
        "code": "# Các lệnh gợi nhớ cho backend Maven, không phải toàn bộ pipeline\nmvn install\nls target\nps -ef | grep java\n# Trong .gitlab-ci.yml: build -> deploy -> check log\n# Dùng runner/tag/user và đường dẫn tương ứng lab của bạn.",
        "exercise": "Theo video, dựng ba stage build, deploy và check log bằng Shell runner trong lab. Ghi lại điều gì xảy ra với target khi runner checkout lại source và cách bạn xử lý artifact giữa các job.",
        "verify": "Runner đúng tag nhận job; JAR tồn tại ở bước deploy, user ứng dụng đúng và HTTP/log xác nhận bản mới chạy.",
        "warning": "Video minh họa điều chỉnh checkout và sudo trên lab. Đây không phải cấu hình áp dụng nguyên trạng cho mọi runner; giới hạn quyền và kiểm tra truyền artifact theo môi trường.",
        "source": "https://docs.gitlab.com/ci/yaml/",
        "quiz": {
          "question": "Job hiển thị pending chưa chạy thường cần xem gì?",
          "options": [
            "Runner online, tags và quyền nhận job.",
            "Đổi màu nút pipeline.",
            "Xóa thư mục dist trên laptop."
          ],
          "correct": 0,
          "explanation": "Job cần runner phù hợp với tags, quyền và phạm vi cấu hình để thực thi."
        },
        "id": 18,
        "chapter": 4,
        "timeline": [
          {
            "time": "4:08",
            "seconds": 248,
            "text": "Phân biệt Shell executor chạy trên server với executor tạo môi trường container."
          },
          {
            "time": "7:41",
            "seconds": 461,
            "text": "Kết nối runner vào project; đọc tags và phạm vi nhận job."
          },
          {
            "time": "9:03",
            "seconds": 543,
            "text": "Khai báo build, deploy, check log trong .gitlab-ci.yml."
          },
          {
            "time": "16:17",
            "seconds": 977,
            "text": "Chuẩn bị thư mục, quyền cho runner và user ứng dụng."
          },
          {
            "time": "19:32",
            "seconds": 1172,
            "text": "Giải thích việc checkout làm mất target; điều chỉnh chiến lược lấy source, copy/chown artifact và xử lý process trước khi chạy bản mới."
          }
        ],
        "videoId": "BfIk9-6zlSo",
        "videoUrl": "https://www.youtube.com/watch?v=BfIk9-6zlSo",
        "captionLanguage": "vi",
        "duration": "32:52",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Tự động triển khai ShoeShop bằng GitLab Runner",
        "labIntro": "Dùng máy lab riêng có Java, Maven và dự án ShoeShop. Shell executor chạy trực tiếp trên máy này. Các đoạn YAML chỉ trích phần lệnh, hãy mở video để đối chiếu cấu trúc job.",
        "labRecap": {
          "question": "Vì sao build thành công mà job deploy không tìm thấy JAR?",
          "answer": "Kiểm tra thư mục làm việc và bước lấy mã nguồn của từng job. Khi runner dọn workspace, thư mục target của lượt build trước có thể biến mất. Cần bàn giao đúng artifact cho job triển khai."
        },
        "lab": [
          {
            "title": "Đăng ký runner cho dự án",
            "check": "Runner xuất hiện trong dự án, ở trạng thái online và nhận đúng tag.",
            "trouble": "Nếu job chờ mãi, so khớp tag, phạm vi dự án và trạng thái tiến trình. Đừng khởi động thêm runner khi dịch vụ đang chạy.",
            "blocks": [
              {
                "label": "Máy lab · quản trị",
                "note": "Ở 02:01 video thêm kho GitLab qua script tải từ mạng. Chỉ tiếp tục khi đã xác thực nguồn gói.",
                "lines": [
                  {
                    "seconds": 116,
                    "command": "apt-get update",
                    "explain": "Cập nhật chỉ mục gói trước khi cài.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 125,
                    "command": "apt-get install gitlab-runner",
                    "explain": "Cài runner từ kho đã cấu hình.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 138,
                    "command": "gitlab-runner -v",
                    "explain": "Đọc phiên bản để đối chiếu quy trình đăng ký.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 184,
                    "command": "gitlab-runner register",
                    "explain": "Kết nối runner với GitLab, chọn Shell executor theo video.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Giữ kín token và không đưa token vào kho mã."
                  },
                  {
                    "seconds": 281,
                    "command": "vi /etc/gitlab-runner/config.toml",
                    "explain": "Đối chiếu executor trong cấu hình.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Không công khai tệp vì có thể chứa thông tin xác thực."
                  },
                  {
                    "seconds": 365,
                    "command": "nohup gitlab-runner run --working-directory /home/gitlab-runner/ --config /etc/gitlab-runner/config.toml --service gitlab-runner --user gitlab-runner 2>&1 &",
                    "explain": "Video chạy runner ở nền với thư mục làm việc và tài khoản riêng.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Chỉ dùng trong lab cô lập nếu chưa có runner chạy sẵn."
                  },
                  {
                    "seconds": 374,
                    "command": "ps -ef| grep gitlab-runner",
                    "explain": "Tìm tiến trình runner, bỏ qua chính dòng grep.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Xác định nơi job build tạo JAR",
            "check": "Đọc log để tìm tài khoản, đường dẫn checkout và tệp JAR bên trong target.",
            "trouble": "Nếu không có JAR, xem lỗi Maven đầu tiên và đối chiếu phiên bản Java của runner với dự án.",
            "blocks": [
              {
                "label": "Trình soạn thảo · .gitlab-ci.yml",
                "note": "Đặt các dòng này vào phần script của job kiểm tra.",
                "lines": [
                  {
                    "seconds": 590,
                    "command": "whoami",
                    "explain": "Xác định tài khoản thực thi job.",
                    "review": true,
                    "source": "editor"
                  },
                  {
                    "seconds": 590,
                    "command": "pwd",
                    "explain": "In đường dẫn của workspace.",
                    "review": true,
                    "source": "editor"
                  },
                  {
                    "seconds": 600,
                    "command": "ls",
                    "explain": "Kiểm tra các tệp vừa checkout.",
                    "review": false,
                    "source": "editor"
                  }
                ]
              },
              {
                "label": "Máy lab · gitlab-runner",
                "note": "Thay RUNNER_ID bằng đoạn nhận diện trong đường dẫn thật của job.",
                "lines": [
                  {
                    "seconds": 813,
                    "command": "su gitlab-runner",
                    "explain": "Chuyển sang ngữ cảnh tài khoản runner.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 820,
                    "command": "cd /home/gitlab-runner/builds/RUNNER_ID/0/shoeshop/shoeshop/",
                    "explain": "Mở thư mục build cụ thể trong ví dụ.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 820,
                    "command": "ls",
                    "explain": "Đối chiếu cây thư mục với log.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 822,
                    "command": "touch sample.txt",
                    "explain": "Tạo tệp thử để quan sát việc dọn workspace.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Chỉ tạo trong thư mục thử nghiệm."
                  },
                  {
                    "seconds": 876,
                    "command": "ls",
                    "explain": "Sau lượt chạy tiếp theo, xem tệp thử còn tồn tại không.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Trình soạn thảo · job build",
                "note": "Xem lại script Maven ở mốc 15:07.",
                "lines": [
                  {
                    "seconds": 907,
                    "command": "mvn install -DskipTests=true",
                    "explain": "Maven đóng gói và cài artifact vào kho cục bộ.",
                    "review": true,
                    "source": "editor",
                    "warning": "Ví dụ bỏ qua chạy kiểm thử. Build thành công chưa chứng minh ứng dụng đúng."
                  }
                ]
              }
            ]
          },
          {
            "title": "Tách thư mục triển khai khỏi workspace",
            "check": "Kiểm tra tên JAR, chủ sở hữu và quyền truy cập của tài khoản shoeshop ở thư mục đích.",
            "trouble": "Nếu gặp Permission denied, xem quyền ở cả thư mục cha và tệp đích. Tránh cấp sudo toàn quyền cho runner.",
            "blocks": [
              {
                "label": "Máy lab · quản trị",
                "note": "Quay lại phiên quản trị và kiểm tra đường dẫn trước khi tạo.",
                "lines": [
                  {
                    "seconds": 977,
                    "command": "mkdir /datas",
                    "explain": "Tạo thư mục cha ngoài vùng checkout.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 1009,
                    "command": "mkdir /datas/shoeshop",
                    "explain": "Tách thư mục ứng dụng khỏi các dự án khác.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 1009,
                    "command": "visudo",
                    "explain": "Video mở cấu hình sudo để phân quyền.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Chỉ cấp những thao tác cần thiết. Kiểm tra thay đổi trước khi lưu."
                  },
                  {
                    "seconds": 1119,
                    "command": "ls /home/gitlab-runner/builds/RUNNER_ID/0/shoeshop/shoeshop/target/",
                    "explain": "Xác nhận tên tệp sau build, thay RUNNER_ID bằng giá trị trong lab.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Trình soạn thảo · job deploy",
                "note": "Ví dụ ban đầu ghi trực tiếp tên và phiên bản JAR.",
                "lines": [
                  {
                    "seconds": 1430,
                    "command": "sudo cp target/shoe-ShopingCart-0.0.1-SNAPSHOT.jar /datas/shoeshop",
                    "explain": "Sao chép artifact ra khỏi workspace.",
                    "review": false,
                    "source": "editor",
                    "warning": "Kiểm tra tệp đích để tránh ghi đè nhầm."
                  },
                  {
                    "seconds": 1430,
                    "command": "sudo chown shoeshop. /datas/shoeshop",
                    "explain": "Đổi chủ thư mục sang tài khoản ứng dụng. Dấu chấm cuối tên người dùng liên quan đến nhóm mặc định.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 1430,
                    "command": "sudo su shoeshop -c \"cd /datas/shoeshop/; nohup java -jar shoe-ShopingCart-0.0.1-SNAPSHOT.jar 2>&1 &\"",
                    "explain": "Chuyển ngữ cảnh sang shoeshop và khởi động Java dưới nền.",
                    "review": false,
                    "source": "editor",
                    "warning": "Chỉ khởi động nếu chưa có bản cũ chiếm cổng."
                  }
                ]
              },
              {
                "label": "Máy lab · kiểm tra",
                "note": "Đối chiếu sau khi job deploy hoàn tất.",
                "lines": [
                  {
                    "seconds": 1451,
                    "command": "ls -l /datas",
                    "explain": "Xem chủ sở hữu của thư mục ứng dụng.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 1456,
                    "command": "ls -l /datas/shoeshop/",
                    "explain": "Xem quyền và tên bản JAR đã chép.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 1601,
                    "command": "ps -ef| grep shoe-ShopingCart-0.0.1-SNAPSHOT.jar | grep -v grep",
                    "explain": "Tìm tiến trình chứa tên JAR, lọc dòng grep.",
                    "review": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 1601,
                    "command": "ps -ef| grep shoe-ShopingCart-0.0.1-SNAPSHOT.jar | grep -v grep | awk '{print $2}'",
                    "explain": "Lấy cột PID để nhận diện tiến trình.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Không dùng kết quả lọc theo chuỗi để tự động dừng hàng loạt."
                  }
                ]
              }
            ]
          },
          {
            "title": "Thay tên cố định bằng biến và kiểm tra log",
            "check": "Đối chiếu đường dẫn, phiên bản, log khởi động và phản hồi thật của ứng dụng.",
            "trouble": "Nếu tệp log trống, kiểm tra quyền ghi, vị trí làm việc và tiến trình Java. Chờ đủ 20 giây không đảm bảo ứng dụng sẵn sàng.",
            "blocks": [
              {
                "label": "Trình soạn thảo · job deploy",
                "note": "Đây là bản thay thế đoạn deploy trước. Xác minh các biến đã được khai báo, có giá trị và trỏ đúng thư mục lab.",
                "lines": [
                  {
                    "seconds": 1713,
                    "command": "sudo cp target/$projectname-$version.jar $projectpath",
                    "explain": "Ghép tên dự án với phiên bản để chọn JAR.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 1713,
                    "command": "sudo chown -R $projectuser. $projectpath",
                    "explain": "Đổi chủ sở hữu toàn bộ cây thư mục.",
                    "review": false,
                    "source": "editor",
                    "warning": "Thao tác đệ quy với biến đường dẫn phải được kiểm tra trước."
                  },
                  {
                    "seconds": 1750,
                    "command": "sudo su $projectuser -c \"cd $projectpath; nohup java -jar $projectname-$version.jar > nohup.out 2>&1 &\"",
                    "explain": "Chạy nền và chuyển cả hai luồng đầu ra vào nohup.out.",
                    "review": false,
                    "source": "editor",
                    "warning": "Dấu > ghi đè log cũ. Video có bước dừng cưỡng bức đã lược bỏ."
                  }
                ]
              },
              {
                "label": "Trình soạn thảo · job kiểm tra",
                "note": "Chỉ xem log trong môi trường được phép.",
                "lines": [
                  {
                    "seconds": 1960,
                    "command": "sleep 20",
                    "explain": "Tạm chờ 20 giây để ứng dụng khởi động.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 1960,
                    "command": "sudo su $projectuser -c \"cd $projectpath; tail -n 10000 nohup.out\"",
                    "explain": "Đọc tối đa 10.000 dòng cuối từ nhật ký.",
                    "review": false,
                    "source": "editor",
                    "warning": "Lọc thông tin nhạy cảm trước khi chia sẻ log CI."
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "ref": "17",
        "title": "GitLab CI/CD (Continuous Delivery)",
        "text": "Từ pipeline tự động của bài trước, tác giả chuyển các bước cần quyết định sang manual rồi kiểm tra người kích hoạt. Bài minh họa cả lượt được phép chạy lẫn lượt bị từ chối.",
        "points": [
          "Thêm when: manual vào job tương ứng trong .gitlab-ci.yml.",
          "Kích hoạt thủ công bước đã đổi thành manual.",
          "Tra biến GitLab CI để biết user thực hiện pipeline/job."
        ],
        "code": "# Đoạn minh họa thêm vào pipeline đã có build job\napprove_release:\n  stage: deploy\n  when: manual\n  allow_failure: false\n  environment:\n    name: staging\n  script:\n    - test -f dist/index.html\n    - echo \"Thay bằng script deploy staging đã kiểm tra\"\n# Khai báo stage deploy và tải artifact build theo cấu hình pipeline.",
        "exercise": "Tạo job thủ công cho staging; thay echo bằng script triển khai lab thực sự, rồi thêm kiểm tra HTTP sau triển khai.",
        "verify": "Không gọi đây là deploy thành công khi mới chỉ echo. Ghi nhận commit/artifact và kết quả HTTP ở môi trường đích.",
        "warning": "Manual job không tự tạo quy trình phân quyền; kiểm tra quyền theo gói GitLab và chính sách dự án.",
        "source": "https://docs.gitlab.com/ci/jobs/job_control/",
        "quiz": {
          "question": "Delivery khác deployment tự động ở điểm nào trong quy trình này?",
          "options": [
            "Có cổng phê duyệt trước môi trường đích.",
            "Không có build.",
            "Không dùng Git."
          ],
          "correct": 0,
          "explanation": "Delivery vẫn tự động chuẩn bị phiên bản; quyết định phát hành có thể cần duyệt."
        },
        "id": 19,
        "chapter": 4,
        "timeline": [
          {
            "time": "0:45",
            "seconds": 45,
            "text": "Thêm when: manual vào job tương ứng trong .gitlab-ci.yml."
          },
          {
            "time": "2:18",
            "seconds": 138,
            "text": "Kích hoạt thủ công bước đã đổi thành manual."
          },
          {
            "time": "3:09",
            "seconds": 189,
            "text": "Tra biến GitLab CI để biết user thực hiện pipeline/job."
          },
          {
            "time": "3:58",
            "seconds": 238,
            "text": "Nếu không đúng user cho phép, in Permission denied và exit 1."
          },
          {
            "time": "4:53",
            "seconds": 293,
            "text": "Thử tài khoản khác để xác nhận pipeline bị ngắt như dự kiến."
          }
        ],
        "videoId": "y-ByTDU_Lg8",
        "videoUrl": "https://www.youtube.com/watch?v=y-ByTDU_Lg8",
        "captionLanguage": "vi",
        "duration": "6:15",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Kiểm tra quyền duyệt triển khai ShoeShop",
        "labIntro": "Dùng pipeline bài 16 trong dự án thử nghiệm. Đối chiếu hai tình huống duyệt và từ chối với các tài khoản được phép dùng cho lab. Các dòng log CI chỉ minh họa lượt chạy.",
        "labRecap": {
          "question": "Nút chạy thủ công đã đủ để giới hạn người triển khai chưa?",
          "answer": "Chưa. Nút tạo điểm dừng để người dùng quyết định. Quyền triển khai còn phụ thuộc cấu hình dự án, môi trường và điều kiện kiểm tra danh tính trong job."
        },
        "lab": [
          {
            "title": "Đặt điểm dừng trước khi triển khai",
            "check": "Sau khi build, job manual chờ thao tác duyệt trước khi thay đổi ứng dụng.",
            "trouble": "Nếu job tự chạy, kiểm tra vị trí khai báo when và các điều kiện rules trong đúng job.",
            "blocks": [
              {
                "label": "Trình soạn thảo · GitLab CI",
                "note": "Giữ bước build. Đối chiếu cấu hình when: manual của job triển khai trong video.",
                "lines": [
                  {
                    "seconds": 54,
                    "command": "mvn install -DskipTests=true",
                    "explain": "Build ứng dụng trước bước chờ phê duyệt.",
                    "review": true,
                    "source": "editor",
                    "warning": "Ví dụ Maven bỏ qua chạy kiểm thử."
                  }
                ]
              }
            ]
          },
          {
            "title": "Đọc log của lượt được phép triển khai",
            "check": "Xác nhận log cho thấy artifact được chép, ứng dụng khởi động và có nhật ký của đúng phiên bản.",
            "trouble": "Nếu job lỗi sau phê duyệt, phân biệt lỗi cấp quyền trên GitLab với quyền ghi tệp trên máy runner.",
            "blocks": [
              {
                "label": "Log CI · chỉ đọc",
                "note": "Các dòng sau do runner in lại. Không dán chúng vào terminal.",
                "lines": [
                  {
                    "seconds": 133,
                    "command": "sudo cp target/$projectname-$version.jar $projectpath",
                    "explain": "Đối chiếu tên artifact và thư mục triển khai.",
                    "review": true,
                    "source": "ci_trace"
                  },
                  {
                    "seconds": 135,
                    "command": "sudo chown -R $projectuser. $projectpath",
                    "explain": "Kiểm tra bước chuyển quyền đệ quy cho tài khoản ứng dụng.",
                    "review": true,
                    "source": "ci_trace"
                  },
                  {
                    "seconds": 136,
                    "command": "sudo su $projectuser -c \"cd $projectpath; nohup java -jar $projectname-$version.jar > nohup.out 2>&1 &\"",
                    "explain": "Nhận diện thao tác khởi động nền và đường dẫn log.",
                    "review": true,
                    "source": "ci_trace"
                  },
                  {
                    "seconds": 148,
                    "command": "sleep 20",
                    "explain": "Runner tạm chờ trước khi đọc log.",
                    "review": true,
                    "source": "ci_trace"
                  },
                  {
                    "seconds": 148,
                    "command": "sudo su $projectuser -c \"cd $projectpath; tail -n 10000 nohup.out\"",
                    "explain": "Kiểm tra thông báo khởi động sau thời gian chờ.",
                    "review": true,
                    "source": "ci_trace"
                  }
                ]
              }
            ]
          },
          {
            "title": "Thử nhánh từ chối khi người duyệt không hợp lệ",
            "check": "Lượt bị từ chối phải có thông báo lỗi, job dừng và bản triển khai cũ không thay đổi.",
            "trouble": "Nếu chỉ thấy thông báo mà job vẫn thành công, kiểm tra mã thoát và cách pipeline xử lý lỗi.",
            "blocks": [
              {
                "label": "Trình soạn thảo · nhánh từ chối",
                "note": "Đối chiếu biến định danh của người kích hoạt và điều kiện kiểm tra trong video. Hai dòng này không tạo thành cơ chế phân quyền đầy đủ.",
                "lines": [
                  {
                    "seconds": 244,
                    "command": "echo \"Permission denied\"",
                    "explain": "In thông báo khi người kích hoạt không thỏa điều kiện.",
                    "review": true,
                    "source": "editor"
                  },
                  {
                    "seconds": 251,
                    "command": "exit 1",
                    "explain": "Kết thúc script với mã lỗi 1.",
                    "review": true,
                    "source": "editor",
                    "warning": "Chỉ đặt trong nhánh từ chối."
                  }
                ]
              }
            ]
          }
        ]
      }
    ],
    "id": 4
  },
  {
    "title": "Docker",
    "en": "Containers & Registries",
    "intro": "Chuẩn hóa cách build và chạy ứng dụng bằng image. Từ container đầu tiên, bạn sẽ tiến đến image frontend/backend, registry riêng và triển khai một phiên bản có thể truy vết.",
    "goals": [
      "Phân biệt image, container, network và volume.",
      "Viết Dockerfile theo nhu cầu build/runtime.",
      "Đẩy image có phiên bản và kết nối pipeline với registry."
    ],
    "lessons": [
      {
        "ref": "18",
        "title": "Container là gì? Tại sao sử dụng Docker?",
        "text": "Tác giả dùng vấn đề nhiều phiên bản runtime và việc chuyển môi trường để dẫn đến Docker. Bài giải thích chuỗi source → Dockerfile → image → registry → container trên server triển khai.",
        "points": [
          "Nhiều dự án cần các phiên bản Node khác nhau gây khó quản lý trên cùng server.",
          "Liên hệ triển khai trên nhiều server và chia tải.",
          "Ví dụ đóng gói môi trường để mang sang máy khác."
        ],
        "code": "docker version\ndocker image ls\ndocker run --name fresher-web -d -p 127.0.0.1:8080:80 nginx:stable\ncurl -I http://127.0.0.1:8080\ndocker ps",
        "exercise": "Chạy Nginx trên loopback cổng 8080, xác định image, container ID, trạng thái và ánh xạ cổng. Dừng container sau bài.",
        "verify": "HTTP trả phản hồi và bạn phân biệt cổng host 8080 với cổng container 80.",
        "warning": "Kiểm tra cổng 8080 còn trống. Không thêm --privileged hay mount host filesystem khi ví dụ không cần.",
        "source": "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/",
        "quiz": {
          "question": "Image và container liên hệ thế nào?",
          "options": [
            "Container là một phiên chạy được tạo từ image.",
            "Image chỉ là tên của một process.",
            "Dừng container luôn xóa image."
          ],
          "correct": 0,
          "explanation": "Một image có thể tạo nhiều container có vòng đời riêng."
        },
        "id": 20,
        "chapter": 5,
        "timeline": [
          {
            "time": "1:29",
            "seconds": 89,
            "text": "Nhiều dự án cần các phiên bản Node khác nhau gây khó quản lý trên cùng server."
          },
          {
            "time": "2:14",
            "seconds": 134,
            "text": "Liên hệ triển khai trên nhiều server và chia tải."
          },
          {
            "time": "3:01",
            "seconds": 181,
            "text": "Ví dụ đóng gói môi trường để mang sang máy khác."
          },
          {
            "time": "4:37",
            "seconds": 277,
            "text": "Mô hình build image, đưa lên registry rồi pull/run ở server đích."
          }
        ],
        "videoId": "hG0scOLs3L0",
        "videoUrl": "https://www.youtube.com/watch?v=hG0scOLs3L0",
        "captionLanguage": "vi",
        "duration": "5:52",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video."
      },
      {
        "ref": "19",
        "title": "Cách sử dụng Docker",
        "text": "Bài cài Docker trên server lab và thực hành trực tiếp vòng đời container/image. Ví dụ đi từ Ubuntu tương tác tới Nginx chạy nền, ánh xạ cổng rồi xem và dọn tài nguyên lab.",
        "points": [
          "Chạy script cài đặt đã chuẩn bị; minh họa cách thực thi file .sh.",
          "docker run với --name và -it để vào container Ubuntu.",
          "exit, docker ps và docker ps -a để xem trạng thái."
        ],
        "code": "docker ps -a\ndocker logs --tail 30 fresher-web\ndocker inspect fresher-web --format '{{.State.Status}}'\ndocker exec fresher-web nginx -t\ndocker stop fresher-web\n# Sau khi không còn cần container lab:\ndocker rm fresher-web",
        "exercise": "Tạo lại container từ bài trước, đọc log và thử một request trước khi stop. So sánh ps và ps -a.",
        "verify": "Giải thích được vì sao container biến mất khỏi ps nhưng vẫn có trong ps -a sau stop.",
        "warning": "Không dùng docker system prune -a hoặc xóa volume để chữa lỗi container chưa được chẩn đoán.",
        "source": "https://docs.docker.com/reference/cli/docker/container/",
        "quiz": {
          "question": "Sửa file bên trong container bằng exec có cập nhật image không?",
          "options": [
            "Có tự động.",
            "Không; cần thay source/Dockerfile rồi build image mới.",
            "Chỉ khi container có tên."
          ],
          "correct": 1,
          "explanation": "Thay đổi trong writable layer của container không viết ngược vào image gốc."
        },
        "id": 21,
        "chapter": 5,
        "timeline": [
          {
            "time": "1:23",
            "seconds": 83,
            "text": "Chạy script cài đặt đã chuẩn bị; minh họa cách thực thi file .sh."
          },
          {
            "time": "3:18",
            "seconds": 198,
            "text": "docker run với --name và -it để vào container Ubuntu."
          },
          {
            "time": "5:04",
            "seconds": 304,
            "text": "exit, docker ps và docker ps -a để xem trạng thái."
          },
          {
            "time": "6:47",
            "seconds": 407,
            "text": "Nginx chạy nền bằng -d, publish port bằng -p."
          },
          {
            "time": "10:18",
            "seconds": 618,
            "text": "stop/rm container và rmi image; phân biệt đối tượng trước khi xóa."
          }
        ],
        "videoId": "jcsSTQk7k5Q",
        "videoUrl": "https://www.youtube.com/watch?v=jcsSTQk7k5Q",
        "captionLanguage": "en-US",
        "duration": "12:45",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Theo dõi vòng đời container Ubuntu và Nginx",
        "labIntro": "Chuẩn bị máy Ubuntu thử nghiệm riêng. Phân biệt lệnh trên máy chủ với lệnh gõ sau khi vào container. Chỉ mở cổng trên mạng lab và giữ lại dữ liệu cần thiết trước khi dọn.",
        "labRecap": {
          "question": "Tại sao container biến mất khỏi docker ps nhưng image vẫn còn?",
          "answer": "docker ps chỉ liệt kê container đang chạy. Container đã dừng vẫn có trong danh sách đầy đủ và image là đối tượng độc lập dùng để tạo container."
        },
        "lab": [
          {
            "title": "Chuẩn bị Docker trên máy chủ",
            "check": "Docker và Compose in được phiên bản, dịch vụ Docker có thể nhận yêu cầu.",
            "trouble": "Nếu không có quyền truy cập daemon, kiểm tra trạng thái dịch vụ và quyền của tài khoản lab trước khi cài lại.",
            "blocks": [
              {
                "label": "Ubuntu · quản trị",
                "note": "Chọn vị trí chứa script của bài.",
                "lines": [
                  {
                    "seconds": 65,
                    "command": "mkdir /tools",
                    "explain": "Tạo thư mục công cụ nếu chưa có.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 65,
                    "command": "cd /tools/",
                    "explain": "Vào thư mục công cụ.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 66,
                    "command": "mkdir docker",
                    "explain": "Tạo thư mục riêng cho Docker.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 68,
                    "command": "cd docker/",
                    "explain": "Chuyển vào thư mục này.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 72,
                    "command": "vi install-docker.sh",
                    "explain": "Mở tệp để soạn script.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Trình soạn thảo · script cài Docker",
                "note": "Đây là các dòng trong script của video. Nếu máy đã có Docker và Compose phù hợp, bỏ qua cài lại.",
                "lines": [
                  {
                    "seconds": 75,
                    "command": "sudo apt update",
                    "explain": "Cập nhật chỉ mục APT.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 75,
                    "command": "sudo apt install -y apt-transport-https ca-certificates curl software-properties-common",
                    "explain": "Cài các gói hỗ trợ truy cập kho HTTPS.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 75,
                    "command": "curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg",
                    "explain": "Tải khóa ký của kho Docker và chuyển định dạng.",
                    "review": false,
                    "source": "editor",
                    "warning": "Xác minh nguồn khóa trước khi cài."
                  },
                  {
                    "seconds": 75,
                    "command": "echo \"deb [signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable\" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null",
                    "explain": "Ghi khai báo kho theo mã phiên bản Ubuntu.",
                    "review": false,
                    "source": "editor",
                    "warning": "Kiểm tra tệp đích trước khi thay đổi."
                  },
                  {
                    "seconds": 75,
                    "command": "sudo apt update",
                    "explain": "Đọc lại chỉ mục sau khi thêm kho.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 75,
                    "command": "sudo apt install -y docker-ce",
                    "explain": "Cài Docker Engine từ kho đã cấu hình.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 75,
                    "command": "sudo systemctl start docker",
                    "explain": "Khởi động dịch vụ Docker.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 75,
                    "command": "sudo systemctl enable docker",
                    "explain": "Cho phép dịch vụ tự chạy khi bật máy.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 75,
                    "command": "sudo curl -L \"https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)\" -o /usr/local/bin/docker-compose",
                    "explain": "Tải bản Compose độc lập phù hợp hệ điều hành và kiến trúc.",
                    "review": false,
                    "source": "editor",
                    "warning": "Bản latest thay đổi theo thời gian. Kiểm tra nguồn và phiên bản."
                  },
                  {
                    "seconds": 75,
                    "command": "sudo chmod +x /usr/local/bin/docker-compose",
                    "explain": "Cấp quyền thực thi cho tệp đã kiểm tra.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 75,
                    "command": "docker --version",
                    "explain": "In phiên bản Docker CLI.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 75,
                    "command": "docker-compose --version",
                    "explain": "Kiểm tra phiên bản Compose độc lập.",
                    "review": false,
                    "source": "editor"
                  }
                ]
              },
              {
                "label": "Ubuntu · quản trị",
                "note": "Chỉ thực thi tệp đã đọc và kiểm tra.",
                "lines": [
                  {
                    "seconds": 83,
                    "command": "chmod +x install-docker.sh",
                    "explain": "Cho phép chạy tệp trực tiếp.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 83,
                    "command": "ls -l",
                    "explain": "Xác nhận bit thực thi trong danh sách quyền.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 100,
                    "command": "bash install-docker.sh",
                    "explain": "Gọi Bash đọc script. Cách này không yêu cầu bit thực thi.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Script có thể thay đổi kho gói và dịch vụ hệ thống."
                  }
                ]
              }
            ]
          },
          {
            "title": "Tạo container Ubuntu và quan sát môi trường",
            "check": "Xác định thư mục hiện tại trong container và công cụ mạng nào có sẵn sau khi cài.",
            "trouble": "Nếu ip không tồn tại, đây có thể là image tối giản. Phân biệt bộ iproute2 với net-tools chứa netstat.",
            "blocks": [
              {
                "label": "Máy chủ · Docker",
                "note": "Dùng image Ubuntu 22.04 trong ví dụ.",
                "lines": [
                  {
                    "seconds": 181,
                    "command": "docker pull ubuntu:22.04",
                    "explain": "Tải đúng tag từ registry.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 192,
                    "command": "docker images",
                    "explain": "Kiểm tra tên và tag image tại máy.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 233,
                    "command": "docker run --name ubuntu -it ubuntu:22.04",
                    "explain": "Tạo container tên ubuntu. -it giữ đầu vào và cấp terminal tương tác.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Container · Ubuntu",
                "note": "Các thay đổi bên dưới thuộc container này.",
                "lines": [
                  {
                    "seconds": 245,
                    "command": "pwd",
                    "explain": "Xem vị trí hiện tại.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 250,
                    "command": "ip a",
                    "explain": "Thử xem các giao diện mạng.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 269,
                    "command": "ls",
                    "explain": "Liệt kê tệp và thư mục.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 277,
                    "command": "cd /home/",
                    "explain": "Chuyển vào thư mục home.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 277,
                    "command": "ls",
                    "explain": "So sánh với thư mục cá nhân trên máy chủ.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 283,
                    "command": "apt update",
                    "explain": "Cập nhật danh mục gói trong container.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 291,
                    "command": "apt install net-tools -y",
                    "explain": "Cài công cụ mạng và tự xác nhận bằng -y.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 296,
                    "command": "netstat -tlpun",
                    "explain": "Xem cổng TCP, UDP đang lắng nghe và tiến trình liên quan.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 306,
                    "command": "exit",
                    "explain": "Thoát shell chính của container.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Khởi động lại đúng container và mở shell phụ",
            "check": "So sánh hai lần thoát. Shell chạy qua exec kết thúc riêng, tiến trình chính vẫn có thể hoạt động.",
            "trouble": "Nếu exec báo container không chạy, xem trạng thái trong danh sách đầy đủ và kiểm tra đúng ID.",
            "blocks": [
              {
                "label": "Máy chủ · Docker",
                "note": "Thay CONTAINER_ID bằng mã container Ubuntu của bạn.",
                "lines": [
                  {
                    "seconds": 314,
                    "command": "docker ps",
                    "explain": "Xem các container đang chạy.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 325,
                    "command": "docker ps -a",
                    "explain": "Thêm cả container đã dừng.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 353,
                    "command": "docker start CONTAINER_ID",
                    "explain": "Khởi động lại container có sẵn.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 359,
                    "command": "docker ps",
                    "explain": "Kiểm tra trạng thái sau khi khởi động.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 390,
                    "command": "docker exec -it ubuntu bash",
                    "explain": "Mở thêm một phiên Bash trong container đang chạy.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Container · phiên exec",
                "note": "So sánh với môi trường trước khi dừng.",
                "lines": [
                  {
                    "seconds": 394,
                    "command": "ls",
                    "explain": "Kiểm tra thư mục của phiên mới.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 395,
                    "command": "netstat -tlpun",
                    "explain": "Xác nhận netstat vẫn còn trong container cũ.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 396,
                    "command": "exit",
                    "explain": "Đóng phiên shell phụ.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Ánh xạ cổng cho hai dịch vụ web",
            "check": "Kiểm tra cổng 9999 và 8888 trên máy lab khi từng container đang chạy. Đối chiếu cột PORTS với cổng 80 bên trong.",
            "trouble": "Nếu cổng đã bị chiếm, kiểm tra các container đang chạy và chọn một cổng máy chủ còn trống.",
            "blocks": [
              {
                "label": "Máy chủ · Docker",
                "note": "Dùng phiên khác để kiểm tra khi Nginx chiếm terminal. Thay NAMESPACE bằng chủ sở hữu image mẫu đã xác minh.",
                "lines": [
                  {
                    "seconds": 472,
                    "command": "docker run --name nginx -p 9999:80 nginx",
                    "explain": "Chuyển cổng 9999 của máy chủ vào cổng 80 của Nginx.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Cổng có thể truy cập từ ngoài máy. Giới hạn mạng lab."
                  },
                  {
                    "seconds": 520,
                    "command": "docker ps -a",
                    "explain": "Xem trạng thái và cổng của Nginx.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 570,
                    "command": "docker run --name car-serv -dp 8888:80 NAMESPACE/car-serv",
                    "explain": "Kết hợp -d chạy nền và -p công bố cổng 8888.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Chỉ chạy image từ nguồn tin cậy."
                  },
                  {
                    "seconds": 584,
                    "command": "docker ps",
                    "explain": "So sánh ánh xạ cổng giữa các container.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Phân biệt dừng, xóa container và gỡ image",
            "check": "Sau khi dọn, kiểm tra riêng danh sách container và danh sách image.",
            "trouble": "Nếu image vẫn được container tham chiếu, kể cả container đã dừng, xem lại các đối tượng trước khi quyết định xóa.",
            "blocks": [
              {
                "label": "Máy chủ · chỉ tài nguyên thử nghiệm",
                "note": "Video thử nhiều thao tác xóa. Xác nhận đúng đối tượng và sao lưu trước khi thay đổi.",
                "lines": [
                  {
                    "seconds": 633,
                    "command": "docker stop ubuntu",
                    "explain": "Dừng ubuntu, vẫn giữ container.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 650,
                    "command": "docker rm car-serv",
                    "explain": "Thử xóa car-serv. Docker thường từ chối nếu nó đang chạy.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Xóa container sẽ mất dữ liệu chưa lưu ngoài container."
                  },
                  {
                    "seconds": 662,
                    "command": "docker rm -f car-serv",
                    "explain": "Video minh họa tùy chọn cưỡng bức.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Có thể ngắt dịch vụ và mất dữ liệu. Không dùng trên máy dùng chung."
                  },
                  {
                    "seconds": 667,
                    "command": "docker images",
                    "explain": "Kiểm tra image vẫn nằm trên máy.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 721,
                    "command": "docker rmi ubuntu",
                    "explain": "Không ghi tag sẽ nhắm đến latest, khác với tag đã tải.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Chỉ quan sát sự khác biệt trong video."
                  },
                  {
                    "seconds": 727,
                    "command": "docker rmi ubuntu:22.04",
                    "explain": "Chỉ rõ tag của image cần gỡ.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Xem xét container phụ thuộc trước khi gỡ."
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "ref": "20",
        "title": "Cách Dockerize các dự án",
        "text": "Bài diễn giải Dockerfile từ tư duy build/run của phần Linux. Tác giả liên hệ mỗi chỉ dẫn với môi trường, source và đầu ra rồi bổ sung kinh nghiệm tối ưu/bảo mật image.",
        "points": [
          "FROM chọn base image chứa môi trường cần cho dự án.",
          "WORKDIR và COPY quyết định nơi làm việc và nơi đặt source.",
          "Phân biệt cổng host với cổng trong container."
        ],
        "code": "# .dockerignore cho ví dụ frontend\n.git\nnode_modules\ndist\n.env\n.env.*\n*.log\n# Sau khi đã có Dockerfile phù hợp:\n# docker build -t frontend-lab:dev .",
        "exercise": "Viết bảng ứng dụng cần: toolchain build, đầu ra, runtime, cổng, user, cấu hình và dữ liệu bền vững. Từ đó tạo Dockerfile riêng cho dự án.",
        "verify": "Image cuối chỉ chứa thành phần chạy cần thiết; không có source credential hoặc dependency phát triển ngoài dự kiến.",
        "warning": "Một build context lớn có thể gửi dữ liệu không cần thiết đến builder; đọc .dockerignore trước khi build.",
        "source": "https://docs.docker.com/build/concepts/context/",
        "quiz": {
          "question": ".dockerignore dùng để làm gì?",
          "options": [
            "Lọc file khỏi build context.",
            "Xóa file trên ổ cứng.",
            "Ẩn container khỏi docker ps."
          ],
          "correct": 0,
          "explanation": "Nó kiểm soát file gửi vào context, không thay thế .gitignore và không xóa file local."
        },
        "id": 22,
        "chapter": 5,
        "timeline": [
          {
            "time": "1:55",
            "seconds": 115,
            "text": "FROM chọn base image chứa môi trường cần cho dự án."
          },
          {
            "time": "3:02",
            "seconds": 182,
            "text": "WORKDIR và COPY quyết định nơi làm việc và nơi đặt source."
          },
          {
            "time": "4:14",
            "seconds": 254,
            "text": "Phân biệt cổng host với cổng trong container."
          },
          {
            "time": "5:16",
            "seconds": 316,
            "text": "Chạy bằng user riêng, chọn image phù hợp/tin cậy và giảm phần không cần thiết trong image."
          }
        ],
        "videoId": "f1Rsz6TQ9TM",
        "videoUrl": "https://www.youtube.com/watch?v=f1Rsz6TQ9TM",
        "captionLanguage": "vi",
        "duration": "8:06",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "slideNote": {
          "command": "RUN pwd",
          "seconds": 226,
          "note": "Ví dụ trên slide Dockerfile, in đường dẫn làm việc trong lúc build."
        }
      },
      {
        "ref": "21",
        "title": "Cách Dockerfile dự án Backend Java",
        "text": "Video dùng backend Java 8 đã triển khai trước đó và viết nhiều biến thể Dockerfile. Trọng tâm là chọn môi trường build, chuyển artifact sang runtime, thử image rồi xem log và user chạy.",
        "points": [
          "Chọn Maven/base image tương thích Java 8 của dự án trong video.",
          "Copy source và thực hiện bước build trong môi trường chứa Maven/Java.",
          "Tách môi trường chạy để chỉ giữ phần cần thiết cho JAR."
        ],
        "code": "# Gợi nhớ quy trình Java 8 trong video; dùng đúng source/backend lab\nmvn install\nls target\n# Sau khi đối chiếu Dockerfile trên màn hình:\ndocker build -t backend-lab:v1 .\ndocker logs --tail 50 <container-backend>\n# Chọn base build/runtime phù hợp Java 8 của dự án.",
        "exercise": "Viết lại các biến thể build/runtime Dockerfile theo video trên bản sao backend lab. So sánh thành phần có trong image, log khởi động và user thực thi.",
        "verify": "HTTP health endpoint hoạt động; container không chạy UID 0; log ứng dụng đọc được qua docker logs.",
        "warning": "Video dùng Java 8. Không tự đổi dự án sang Java 21 khi chép ghi chú. Đối chiếu tag image/cú pháp với video và hỗ trợ hiện tại trước khi dùng.",
        "source": "https://docs.docker.com/guides/java/containerize/",
        "quiz": {
          "question": "EXPOSE 8080 có tự mở cổng 8080 trên host không?",
          "options": [
            "Có.",
            "Không; cần publish port khi chạy.",
            "Chỉ khi dùng JAR."
          ],
          "correct": 1,
          "explanation": "EXPOSE mô tả cổng dự kiến; docker run -p hoặc cấu hình tương đương mới tạo port mapping."
        },
        "id": 23,
        "chapter": 5,
        "timeline": [
          {
            "time": "1:39",
            "seconds": 99,
            "text": "Chọn Maven/base image tương thích Java 8 của dự án trong video."
          },
          {
            "time": "3:30",
            "seconds": 210,
            "text": "Copy source và thực hiện bước build trong môi trường chứa Maven/Java."
          },
          {
            "time": "5:17",
            "seconds": 317,
            "text": "Tách môi trường chạy để chỉ giữ phần cần thiết cho JAR."
          },
          {
            "time": "7:17",
            "seconds": 437,
            "text": "Build/tag image và chạy container; so sánh các phiên bản Dockerfile."
          },
          {
            "time": "13:14",
            "seconds": 794,
            "text": "Đọc log realtime, kiểm tra dự án chạy và nhận diện user mặc định trong container."
          }
        ],
        "videoId": "8hevZ3LQ5MU",
        "videoUrl": "https://www.youtube.com/watch?v=8hevZ3LQ5MU",
        "captionLanguage": "vi",
        "duration": "14:52",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "So sánh ba image cho backend Java ShoeShop",
        "labIntro": "Dùng source ShoeShop và Docker trên máy lab. Mở các mốc video để hoàn thiện Dockerfile vì các dòng RUN bên dưới chỉ là trích đoạn. So sánh kích thước, log và tài khoản thực thi của từng phiên bản.",
        "labRecap": {
          "question": "Làm sao biết ứng dụng thực sự chạy dưới tài khoản riêng?",
          "answer": "Tìm tiến trình Java trong container và đọc cột người dùng. Tạo tài khoản hoặc đổi chủ thư mục chưa đủ để xác nhận danh tính của tiến trình."
        },
        "lab": [
          {
            "title": "Build bản đầu tiên và kiểm tra cổng 8888",
            "check": "Có image shoeshop:v1 và container ánh xạ cổng 8888 sang 8080.",
            "trouble": "Nếu Maven không tìm thấy dự án, kiểm tra thư mục làm việc và vị trí sao chép mã nguồn trong Dockerfile.",
            "blocks": [
              {
                "label": "Máy chủ · thư mục dự án",
                "note": "Đối chiếu môi trường Maven và Java 8 của ví dụ.",
                "lines": [
                  {
                    "seconds": 23,
                    "command": "ls",
                    "explain": "Kiểm tra mã nguồn trước khi build.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 35,
                    "command": "vi Dockerfile",
                    "explain": "Mở Dockerfile để khai báo các stage.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Trình soạn thảo · Dockerfile",
                "note": "RUN được thực thi trong quá trình build image.",
                "lines": [
                  {
                    "seconds": 232,
                    "command": "RUN mvn install -DskipTests=true",
                    "explain": "Đóng gói dự án bằng Maven.",
                    "review": true,
                    "source": "editor",
                    "warning": "Bỏ qua chạy kiểm thử chỉ phù hợp để minh họa bước build."
                  }
                ]
              },
              {
                "label": "Máy chủ · Docker",
                "note": "Đối chiếu đoạn chuyển JAR sang môi trường chạy trước khi build.",
                "lines": [
                  {
                    "seconds": 465,
                    "command": "docker build -t shoeshop:v1 .",
                    "explain": "Gắn tag v1 và dùng thư mục hiện tại làm build context.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 489,
                    "command": "docker images",
                    "explain": "Đọc kích thước image để so với v2.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 520,
                    "command": "docker run --name shoeshop -dp 8888:8080 shoeshop:v1",
                    "explain": "Chạy nền, chuyển cổng 8888 vào 8080.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Giới hạn truy cập ở mạng lab."
                  },
                  {
                    "seconds": 523,
                    "command": "docker ps -a",
                    "explain": "Kiểm tra cả container bị thoát sớm.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Thay môi trường chạy ở phiên bản v2",
            "check": "So sánh SIZE của v1 và v2. Xác nhận dịch vụ thứ hai sử dụng cổng máy chủ 9999.",
            "trouble": "Nếu apk không có, kiểm tra base image của stage đang chỉnh. Lệnh này dành cho môi trường Alpine.",
            "blocks": [
              {
                "label": "Máy chủ · thư mục dự án",
                "note": "Giữ lại bản đầu để so sánh.",
                "lines": [
                  {
                    "seconds": 587,
                    "command": "cp Dockerfile Dockerfile-v2",
                    "explain": "Sao chép Dockerfile sang tệp v2.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Trình soạn thảo · Dockerfile-v2",
                "note": "Video thay môi trường runtime.",
                "lines": [
                  {
                    "seconds": 638,
                    "command": "RUN apk add openjdk8",
                    "explain": "Cài OpenJDK 8 trong Alpine ở bước build.",
                    "review": true,
                    "source": "editor",
                    "warning": "Xác minh gói tồn tại ở phiên bản Alpine dùng trong lab."
                  }
                ]
              },
              {
                "label": "Máy chủ · Docker",
                "note": "Kiểm tra tệp vừa sửa và chọn đúng tên khi build.",
                "lines": [
                  {
                    "seconds": 650,
                    "command": "vi Dockerfile-v2",
                    "explain": "Mở lại phiên bản v2.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 659,
                    "command": "docker build -t shoeshop:v2 -f Dockerfile-v2 .",
                    "explain": "-f chọn Dockerfile-v2 thay cho tệp mặc định.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 678,
                    "command": "docker run --name shoeshop-v2 -dp 9999:8080 shoeshop:v2",
                    "explain": "Dùng tên và cổng riêng để cùng tồn tại với v1.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 685,
                    "command": "docker ps -a",
                    "explain": "Đối chiếu trạng thái hai container.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 689,
                    "command": "docker images",
                    "explain": "So sánh kích thước hai image.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Tách người chạy ứng dụng ở phiên bản v3",
            "check": "Xác minh image v3 được tạo và container mới có cổng 7777 trỏ đến 8080.",
            "trouble": "Nếu ứng dụng không ghi được tệp, kiểm tra đường dẫn runtime thực tế và chủ sở hữu thư mục.",
            "blocks": [
              {
                "label": "Máy chủ · thư mục dự án",
                "note": "Dùng v2 làm điểm xuất phát.",
                "lines": [
                  {
                    "seconds": 720,
                    "command": "cp Dockerfile-v2 Dockerfile-v3",
                    "explain": "Tạo tệp v3 giữ nguyên v2.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Trình soạn thảo · Dockerfile-v3",
                "note": "Đối chiếu thêm chỉ thị chọn người dùng trong tệp đầy đủ.",
                "lines": [
                  {
                    "seconds": 739,
                    "command": "RUN adduser -D shoeshop",
                    "explain": "Tạo tài khoản shoeshop trong image Alpine.",
                    "review": true,
                    "source": "editor"
                  },
                  {
                    "seconds": 747,
                    "command": "RUN chown -R shoeshop:shoeshop /run",
                    "explain": "Thay chủ sở hữu và nhóm cho cây thư mục /run.",
                    "review": true,
                    "source": "editor",
                    "warning": "Thao tác đệ quy trong image minh họa. Không áp dụng lên /run của máy chủ."
                  }
                ]
              },
              {
                "label": "Máy chủ · Docker",
                "note": "Chạy bản mới với tên riêng.",
                "lines": [
                  {
                    "seconds": 759,
                    "command": "vi Dockerfile-v3",
                    "explain": "Kiểm tra lại nội dung v3.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 762,
                    "command": "docker build -t shoeshop:v3 -f Dockerfile-v3 .",
                    "explain": "Build image từ tệp v3.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 771,
                    "command": "docker images",
                    "explain": "Xác nhận tag v3 xuất hiện.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 781,
                    "command": "docker run --name shoeshop-v3 -dp 7777:8080 shoeshop:v3",
                    "explain": "Ánh xạ cổng 7777 sang cổng ứng dụng.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 784,
                    "command": "docker ps -a",
                    "explain": "Tìm tên và trạng thái của shoeshop-v3.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Đọc log và đối chiếu quyền thực tế",
            "check": "Xác định tài khoản của tiến trình Java ở v3. So sánh với chủ sở hữu tệp ở v2 và v3.",
            "trouble": "Nếu container đã thoát thì exec không mở được shell. Đọc log khởi động trước để tìm lỗi đầu tiên.",
            "blocks": [
              {
                "label": "Máy chủ · Docker",
                "note": "Quan sát log, sau đó dừng theo dõi bằng Ctrl+C.",
                "lines": [
                  {
                    "seconds": 794,
                    "command": "docker logs shoeshop-v3",
                    "explain": "Đọc log container.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Không chia sẻ nhật ký chứa thông tin nhạy cảm."
                  },
                  {
                    "seconds": 807,
                    "command": "docker logs -f shoeshop-v3",
                    "explain": "-f tiếp tục hiển thị các dòng mới.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 844,
                    "command": "docker exec -it shoeshop-v3 sh",
                    "explain": "Vào shell sh của container v3.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Container · v3",
                "note": "Kiểm tra tiến trình thay vì chỉ nhìn tên tài khoản trong Dockerfile.",
                "lines": [
                  {
                    "seconds": 862,
                    "command": "ls -l",
                    "explain": "Đọc cột chủ sở hữu và nhóm.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 862,
                    "command": "ps -ef| grep shoe",
                    "explain": "Đọc người dùng trên dòng Java phù hợp, bỏ qua grep.",
                    "review": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 869,
                    "command": "exit",
                    "explain": "Trở lại máy chủ.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Máy chủ · Docker",
                "note": "Mở v2 để đối chiếu.",
                "lines": [
                  {
                    "seconds": 875,
                    "command": "docker exec -it shoeshop-v2 sh",
                    "explain": "Vào shell của phiên bản trước.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Container · v2",
                "note": "Rời shell sau khi xem.",
                "lines": [
                  {
                    "seconds": 875,
                    "command": "ls -l",
                    "explain": "So sánh quyền tệp ở v2 với v3.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Máy chủ · thư mục dự án",
                "note": "Quay về nơi chứa Dockerfile.",
                "lines": [
                  {
                    "seconds": 881,
                    "command": "cat Dockerfile-v3",
                    "explain": "Đọc lại v3 để liên hệ cấu hình với kết quả quan sát.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "ref": "22",
        "title": "Cách Dockerfile dự án Frontend",
        "text": "Bài dùng đúng dự án todolist Vue.js, build bằng Node 18.18 Alpine trong ví dụ, sau đó chuyển dist sang Nginx Alpine. Đây là multi-stage build gắn với dự án đã học ở phần Linux.",
        "points": [
          "Tạo build stage, chọn Node 18.18 Alpine, đặt thư mục và copy source.",
          "npm install rồi npm run build; Vue tạo dist, ví dụ React được đối chiếu với build.",
          "Run stage dùng Nginx Alpine và copy artifact vào /usr/share/nginx/html."
        ],
        "code": "# Diễn giải mẫu multi-stage theo các bước nói trong video\n# Phiên bản Node là bối cảnh lúc quay, không phải khuyến nghị mới nhất.\nFROM node:18.18-alpine AS build\nWORKDIR /app\nCOPY . .\nRUN npm install && npm run build\nFROM nginx:alpine\nCOPY --from=build /app/dist/ /usr/share/nginx/html/\nEXPOSE 80\nCMD [\"nginx\", \"-g\", \"daemon off;\"]",
        "exercise": "Đối chiếu mẫu diễn giải với Dockerfile tác giả hiển thị, build todolist trong lab rồi thử ánh xạ cổng 6868:80 như ví dụ. Ghi lại base-image tag và lỗi tương thích nếu có.",
        "verify": "Runtime image không chứa node_modules của bước build; HTML/JS/CSS tải đúng và route hoạt động.",
        "warning": "Đây là mẫu tái diễn giải từ phụ đề, không bảo đảm từng ký tự giống file tác giả. Video dùng Node 18.18; không coi phiên bản cũ là lựa chọn production hiện tại.",
        "source": "https://docs.docker.com/build/building/multi-stage/",
        "quiz": {
          "question": "Lợi ích chính của multi-stage trong ví dụ này?",
          "options": [
            "Runtime không cần mang toàn bộ toolchain Node.",
            "Ứng dụng không cần JavaScript nữa.",
            "Bỏ qua mọi test."
          ],
          "correct": 0,
          "explanation": "Builder tạo artifact; runtime giữ thành phần phục vụ web cần thiết."
        },
        "id": 24,
        "chapter": 5,
        "timeline": [
          {
            "time": "0:39",
            "seconds": 39,
            "text": "Tạo build stage, chọn Node 18.18 Alpine, đặt thư mục và copy source."
          },
          {
            "time": "1:17",
            "seconds": 77,
            "text": "npm install rồi npm run build; Vue tạo dist, ví dụ React được đối chiếu với build."
          },
          {
            "time": "1:40",
            "seconds": 100,
            "text": "Run stage dùng Nginx Alpine và copy artifact vào /usr/share/nginx/html."
          },
          {
            "time": "2:15",
            "seconds": 135,
            "text": "Dùng CMD chạy nginx với daemon off; build image."
          },
          {
            "time": "2:58",
            "seconds": 178,
            "text": "Chạy todolist:v1, ánh xạ cổng ví dụ 6868:80 rồi kiểm tra trình duyệt."
          }
        ],
        "videoId": "hatG0t8C69o",
        "videoUrl": "https://www.youtube.com/watch?v=hatG0t8C69o",
        "captionLanguage": "vi",
        "duration": "4:19",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Đóng gói ToDoList từ Vue sang Nginx",
        "labIntro": "Dùng mã nguồn ToDoList và Docker. Đối chiếu video để viết Dockerfile hai stage. Ví dụ dùng Node 18.18 Alpine để build và Nginx Alpine để phục vụ trang tĩnh.",
        "labRecap": {
          "question": "Vì sao trình duyệt không cần máy chủ Node khi chạy bản này?",
          "answer": "Node tạo bộ tệp tĩnh trong dist ở stage build. Stage runtime chỉ cần Nginx phục vụ các tệp đã tạo."
        },
        "lab": [
          {
            "title": "Tạo bộ tệp tĩnh bằng Node",
            "check": "Bước build sinh thư mục dist có HTML, JavaScript và CSS.",
            "trouble": "Nếu npm không thấy package.json, đối chiếu đường dẫn nguồn và thư mục làm việc trong stage build.",
            "blocks": [
              {
                "label": "Máy chủ · thư mục dự án",
                "note": "Kiểm tra các tệp của dự án Vue trước khi soạn Dockerfile.",
                "lines": [
                  {
                    "seconds": 41,
                    "command": "ls",
                    "explain": "Xác định vị trí package.json.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Trình soạn thảo · Dockerfile",
                "note": "Đặt hai chỉ thị này sau khi chọn môi trường Node và sao chép mã nguồn. Chúng chạy trong quá trình build image.",
                "lines": [
                  {
                    "seconds": 81,
                    "command": "RUN npm install",
                    "explain": "Cài các phụ thuộc khai báo trong dự án.",
                    "review": true,
                    "source": "editor",
                    "warning": "Chỉ cài từ dự án đã kiểm tra."
                  },
                  {
                    "seconds": 85,
                    "command": "RUN npm run build",
                    "explain": "Gọi script build để Vue tạo dist.",
                    "review": true,
                    "source": "editor"
                  }
                ]
              }
            ]
          },
          {
            "title": "Dùng Nginx để phục vụ thư mục dist",
            "check": "Máy chủ có image todolist:v1. Truy cập cổng 6868 trong mạng lab và kiểm tra trang cùng tài nguyên JS, CSS.",
            "trouble": "Nếu thấy trang mặc định Nginx, kiểm tra đường dẫn dist trong stage build và nơi đặt index.html ở stage chạy.",
            "blocks": [
              {
                "label": "Máy chủ · Docker",
                "note": "Đối chiếu đoạn chuyển nội dung dist vào /usr/share/nginx/html và cấu hình Nginx chạy ở foreground trước khi build.",
                "lines": [
                  {
                    "seconds": 161,
                    "command": "docker build -t todolist:v1 .",
                    "explain": "Đặt tag v1 cho image được build từ thư mục hiện tại.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 198,
                    "command": "docker run --name todolist-v1 -dp 6868:80 todolist:v1",
                    "explain": "Chạy nền và chuyển cổng 6868 của máy chủ sang cổng 80 trong container.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Giới hạn truy cập trong mạng thử nghiệm."
                  },
                  {
                    "seconds": 225,
                    "command": "vi Dockerfile",
                    "explain": "Đọc lại Dockerfile và phân biệt stage nào đang dùng Node, stage nào dùng Nginx.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "ref": "23",
        "title": "Cách cài đặt Docker Registry miễn phí",
        "text": "Bài giới thiệu hai hướng đã thực hành trong video: Docker Hub và private registry. Phần registry riêng đi qua hostname, chứng chỉ tự ký và cấu hình client tin cậy để push/pull.",
        "points": [
          "Đăng nhập Docker Hub và xem các image đã có.",
          "Gắn tag theo repository đích rồi docker push.",
          "Giải thích lý do nên tách registry server khỏi GitLab khi triển khai thực tế."
        ],
        "code": "docker volume create registry-lab-data\ndocker run -d --name registry-lab -p 127.0.0.1:5000:5000 \\\n  -v registry-lab-data:/var/lib/registry registry:2\n# Với image frontend-lab:dev bạn đã build:\ndocker tag frontend-lab:dev localhost:5000/frontend-lab:v1\ndocker push localhost:5000/frontend-lab:v1",
        "exercise": "Push image lab, đọc digest trả về và thử pull lại. Chỉ dùng loopback cho ví dụ HTTP local; truy cập từ máy khác cần thiết kế TLS/auth đúng.",
        "verify": "Image có trong registry, pull được từ đúng đích và bạn ghi nhận tag cùng digest.",
        "warning": "Không mở registry chưa có xác thực ra mạng công cộng. Xóa volume sẽ làm mất image lưu trong registry lab.",
        "source": "https://distribution.github.io/distribution/about/deploying/",
        "quiz": {
          "question": "Vì sao digest hữu ích hơn chỉ ghi latest?",
          "options": [
            "Nó chỉ ra nội dung image cụ thể.",
            "Nó thay mật khẩu registry.",
            "Nó tự thêm HTTPS."
          ],
          "correct": 0,
          "explanation": "Tag có thể được gán lại; digest giúp truy vết chính xác nội dung đã phát hành."
        },
        "id": 25,
        "chapter": 5,
        "timeline": [
          {
            "time": "4:18",
            "seconds": 258,
            "text": "Đăng nhập Docker Hub và xem các image đã có."
          },
          {
            "time": "6:34",
            "seconds": 394,
            "text": "Gắn tag theo repository đích rồi docker push."
          },
          {
            "time": "8:38",
            "seconds": 518,
            "text": "Giải thích lý do nên tách registry server khỏi GitLab khi triển khai thực tế."
          },
          {
            "time": "10:55",
            "seconds": 655,
            "text": "Chạy registry:2, port 5000, volume và các cấu hình liên quan chứng chỉ."
          },
          {
            "time": "13:11",
            "seconds": 791,
            "text": "Phân tích lỗi chứng chỉ tự ký; đặt CA cho Docker client và kiểm tra lại."
          }
        ],
        "videoId": "XuxZo3SB8rg",
        "videoUrl": "https://www.youtube.com/watch?v=XuxZo3SB8rg",
        "captionLanguage": "vi",
        "duration": "17:33",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Đưa image ToDoList lên Docker Hub và registry riêng",
        "labIntro": "Dùng image todolist:v1 từ bài 22. NAMESPACE là kho của tài khoản bạn có quyền dùng. REGISTRY_IP và CLIENT_IP là địa chỉ hai máy lab. USER là tài khoản nhận tệp. Thay tất cả ký hiệu trước khi làm theo.",
        "labRecap": {
          "question": "Registry chạy bình thường nhưng client thứ hai vẫn báo lỗi chứng chỉ, vì sao?",
          "answer": "Mỗi máy chạy Docker có cấu hình tin cậy riêng. Kiểm tra chứng chỉ công khai, tên máy hoặc IP và cổng của registry trên đúng client."
        },
        "lab": [
          {
            "title": "Gắn tag và thử tải lại từ Docker Hub",
            "check": "Đối chiếu tag và image ID trên máy sau khi pull. Nếu kho riêng tư, cần đăng nhập đúng tài khoản có quyền đọc.",
            "trouble": "Nếu push bị từ chối, kiểm tra namespace, tên repository và quyền ghi trước khi thử lại.",
            "blocks": [
              {
                "label": "Máy khách · Docker Hub",
                "note": "Chỉ tải lên image được phép chia sẻ. Ví dụ thử pull sau khi logout.",
                "lines": [
                  {
                    "seconds": 231,
                    "command": "docker images",
                    "explain": "Tìm image todolist:v1 có sẵn.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 293,
                    "command": "docker login",
                    "explain": "Đăng nhập tương tác vào Docker Hub.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Không đưa token vào lịch sử lệnh hoặc ảnh chụp."
                  },
                  {
                    "seconds": 411,
                    "command": "docker tag todolist:v1 NAMESPACE/todolist:v1",
                    "explain": "Gắn tên đích cho image cục bộ. Thao tác này chưa gửi dữ liệu.",
                    "review": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 411,
                    "command": "docker images",
                    "explain": "So sánh ID của hai tag.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 411,
                    "command": "docker push NAMESPACE/todolist:v1",
                    "explain": "Đẩy các lớp image đến repository đích.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Đảm bảo image không chứa bí mật và đã chọn đúng quyền hiển thị."
                  },
                  {
                    "seconds": 443,
                    "command": "docker logout",
                    "explain": "Đăng xuất trước khi kiểm tra khả năng đọc công khai.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 451,
                    "command": "docker rmi NAMESPACE/todolist:v1",
                    "explain": "Gỡ tên đích trên máy, không xóa repository từ xa.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Kiểm tra còn bản image cần giữ."
                  },
                  {
                    "seconds": 454,
                    "command": "docker pull NAMESPACE/todolist:v1",
                    "explain": "Kéo lại tag từ Docker Hub.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 460,
                    "command": "docker images",
                    "explain": "Kiểm tra danh sách image sau khi tải.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Chuẩn bị chứng chỉ và thư mục dữ liệu",
            "check": "Thư mục certs chứa domain.crt và domain.key. Registry có volume dữ liệu, chứng chỉ và ánh xạ cổng 5000.",
            "trouble": "Nếu tạo chứng chỉ lỗi, kiểm tra thư mục certs đã tồn tại và mọi REGISTRY_IP đã được thay bằng địa chỉ của máy lab.",
            "blocks": [
              {
                "label": "Máy registry · quản trị",
                "note": "Giữ nguyên cách viết regsitry trong dữ liệu OCR. Đối chiếu video để dùng cùng một tên thư mục xuyên suốt.",
                "lines": [
                  {
                    "seconds": 550,
                    "command": "mkdir regsitry",
                    "explain": "Tạo thư mục cho stack registry.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 552,
                    "command": "cd regsitry/",
                    "explain": "Mở đúng thư mục vừa tạo.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 569,
                    "command": "apt install openssl",
                    "explain": "Cài OpenSSL nếu chưa có.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 601,
                    "command": "mkdir certs",
                    "explain": "Chuẩn bị nơi chứa khóa và chứng chỉ trước khi tạo.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 604,
                    "command": "openssl req -newkey rsa:4096 -nodes -sha256 -keyout certs/domain.key -subj \"/CN=REGISTRY_IP\" -addext \"subjectAltName = DNS:REGISTRY_IP,IP:REGISTRY_IP\" -x509 -days 365 -out certs/domain.crt",
                    "explain": "Ví dụ tạo chứng chỉ tự ký với địa chỉ registry trong SAN.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Khóa riêng không có mật khẩu. Hạn chế quyền đọc, không gửi domain.key sang client."
                  },
                  {
                    "seconds": 605,
                    "command": "ls certs/",
                    "explain": "Xác nhận tên tệp, không in nội dung khóa.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 628,
                    "command": "vi docker-compose.yml",
                    "explain": "Mở tệp Compose. Đối chiếu video để khai báo registry:2, cổng và đường dẫn chứng chỉ.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 694,
                    "command": "mkdir data",
                    "explain": "Tạo vị trí lưu dữ liệu lâu dài.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 700,
                    "command": "docker-compose up -d",
                    "explain": "Khởi động stack ở chế độ nền.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Chỉ dùng trong mạng lab đã giới hạn truy cập."
                  },
                  {
                    "seconds": 709,
                    "command": "docker-compose ps",
                    "explain": "Kiểm tra trạng thái dịch vụ registry.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Cấu hình tin cậy trên máy registry",
            "check": "Sau khi đặt chứng chỉ công khai vào đúng thư mục, kết nối lại không còn lỗi chứng chỉ tự ký.",
            "trouble": "Nếu còn lỗi x509, kiểm tra giá trị SAN và tên thư mục phải khớp chính xác địa chỉ cùng cổng đã dùng.",
            "blocks": [
              {
                "label": "Máy registry · Docker client",
                "note": "So sánh hai lần kết nối trước và sau khi cấu hình chứng chỉ.",
                "lines": [
                  {
                    "seconds": 765,
                    "command": "docker login REGISTRY_IP:5000",
                    "explain": "Quan sát lỗi kết nối ban đầu nếu chứng chỉ chưa được tin cậy.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 836,
                    "command": "mkdir -p /etc/docker/certs.d/REGISTRY_IP:5000/",
                    "explain": "Tạo thư mục dành cho địa chỉ registry và cổng 5000.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 867,
                    "command": "cp certs/domain.crt /etc/docker/certs.d/REGISTRY_IP:5000/ca.crt",
                    "explain": "Đặt chứng chỉ công khai làm ca.crt.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Xác nhận nguồn chứng chỉ trước khi tin cậy."
                  },
                  {
                    "seconds": 872,
                    "command": "systemctl restart docker",
                    "explain": "Khởi động lại Docker theo ví dụ.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Có thể làm gián đoạn các container đang chạy."
                  },
                  {
                    "seconds": 884,
                    "command": "docker login REGISTRY_IP:5000",
                    "explain": "Thử kết nối lại cùng địa chỉ.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Kết nối máy khách thứ hai và đẩy image",
            "check": "Đối chiếu tên đích có REGISTRY_IP:5000 và kiểm tra kết quả push trả về từ registry riêng.",
            "trouble": "Nếu push đi nhầm Docker Hub, kiểm tra phần đầu tiên của tag đã có địa chỉ registry kèm cổng chưa.",
            "blocks": [
              {
                "label": "Máy khách thứ hai · quản trị",
                "note": "Chuẩn bị thư mục tin cậy trên máy nhận.",
                "lines": [
                  {
                    "seconds": 908,
                    "command": "mkdir -p /etc/docker/certs.d/REGISTRY_IP:5000/",
                    "explain": "Tạo thư mục theo cùng địa chỉ và cổng.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Máy registry · SSH",
                "note": "Thay USER ở cả hai vị trí và CLIENT_IP bằng máy nhận.",
                "lines": [
                  {
                    "seconds": 933,
                    "command": "scp certs/domain.crt USER@CLIENT_IP:/home/USER",
                    "explain": "Chỉ sao chép chứng chỉ công khai sang máy khách.",
                    "review": false,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Máy khách thứ hai · Docker",
                "note": "Kiểm tra đúng chứng chỉ và image trước khi đẩy.",
                "lines": [
                  {
                    "seconds": 956,
                    "command": "cp /home/USER/domain.crt /etc/docker/certs.d/REGISTRY_IP:5000/ca.crt",
                    "explain": "Cài bản chứng chỉ nhận qua SSH dưới tên ca.crt.",
                    "review": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 959,
                    "command": "systemctl restart docker",
                    "explain": "Nạp lại Docker theo video.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Cân nhắc ảnh hưởng đến các dịch vụ trên máy."
                  },
                  {
                    "seconds": 968,
                    "command": "docker login REGISTRY_IP:5000",
                    "explain": "Kiểm tra kết nối TLS tới registry.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 992,
                    "command": "docker images",
                    "explain": "Tìm tag nguồn todolist:v1.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 1020,
                    "command": "docker tag todolist:v1 REGISTRY_IP:5000/NAMESPACE/todolist:v1",
                    "explain": "Tạo tag chỉ rõ registry riêng.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 1023,
                    "command": "docker push REGISTRY_IP:5000/NAMESPACE/todolist:v1",
                    "explain": "Gửi image theo tag vừa đặt.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Chỉ gửi dữ liệu được phép chia sẻ tới registry lab."
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "ref": "24",
        "title": "Cách cài đặt Harbor Registry",
        "text": "Bài tiếp tục phương án có domain và VPS: tạo server, trỏ domain, lấy chứng chỉ rồi cài Harbor. Phần cuối nhấn mạnh kiểm soát truy cập và bảo vệ tài nguyên registry.",
        "points": [
          "Minh họa tạo Ubuntu server qua EC2 như một VPS cho registry.",
          "Trỏ domain tới server mới và chuẩn bị môi trường.",
          "Dùng Certbot lấy chứng chỉ, có phần standalone/xác thực domain."
        ],
        "code": "# Sau khi Harbor lab đã cài TLS hợp lệ\n# Nhập mật khẩu tương tác, không ghi vào command line:\ndocker login <harbor-host>\ndocker tag frontend-lab:dev <harbor-host>/<project>/frontend:v1\ndocker push <harbor-host>/<project>/frontend:v1\ndocker pull <harbor-host>/<project>/frontend:v1",
        "exercise": "Đọc hướng dẫn Harbor cho phiên bản chọn dùng. Tạo project lab và một account chỉ có quyền cần thiết, thử push/pull rồi kiểm tra lịch sử artifact.",
        "verify": "Quyền giới hạn hoạt động đúng; client xác minh TLS; dữ liệu có vị trí lưu và backup rõ ràng.",
        "warning": "Không bỏ xác minh TLS chỉ để làm docker login hết lỗi. Với CA nội bộ, cài trust đúng hướng dẫn.",
        "source": "https://goharbor.io/docs/",
        "quiz": {
          "question": "CI nên dùng credential nào để push image?",
          "options": [
            "Tài khoản admin dùng chung vô thời hạn.",
            "Robot/service account với phạm vi quyền cần thiết.",
            "Mật khẩu ghi cứng trong Dockerfile."
          ],
          "correct": 1,
          "explanation": "Danh tính automation riêng giúp giới hạn quyền, thu hồi và truy vết."
        },
        "id": 26,
        "chapter": 5,
        "timeline": [
          {
            "time": "1:39",
            "seconds": 99,
            "text": "Minh họa tạo Ubuntu server qua EC2 như một VPS cho registry."
          },
          {
            "time": "3:11",
            "seconds": 191,
            "text": "Trỏ domain tới server mới và chuẩn bị môi trường."
          },
          {
            "time": "4:44",
            "seconds": 284,
            "text": "Dùng Certbot lấy chứng chỉ, có phần standalone/xác thực domain."
          },
          {
            "time": "8:13",
            "seconds": 493,
            "text": "Chỉnh cấu hình Harbor, mật khẩu và database rồi chạy cài đặt."
          },
          {
            "time": "9:55",
            "seconds": 595,
            "text": "Đọc project/quyền trong giao diện; phần cuối bàn cách hạn chế truy cập từ internet."
          }
        ],
        "videoId": "nW_91AiC1cI",
        "videoUrl": "https://www.youtube.com/watch?v=nW_91AiC1cI",
        "captionLanguage": "vi",
        "duration": "12:29",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Cài Harbor với tên miền riêng và đẩy ToDoList",
        "labIntro": "Chuẩn bị máy Ubuntu riêng và DNS thuộc quyền quản lý của bạn. REGISTRY_HOST là tên miền lab, EMAIL_LAB là địa chỉ liên hệ, PROJECT là dự án Harbor. Phiên bản trong video dùng để đối chiếu.",
        "labRecap": {
          "question": "Đăng nhập thành công có đảm bảo đẩy được image không?",
          "answer": "Không. Xác nhận dự án tồn tại, tài khoản có quyền ghi và đường dẫn tag khớp đúng registry cùng tên dự án."
        },
        "lab": [
          {
            "title": "Kiểm tra môi trường máy chủ",
            "check": "Docker và Compose có phiên bản phù hợp với bộ cài Harbor. DNS trỏ về máy chủ lab.",
            "trouble": "Nếu script lỗi, kiểm tra shell được dùng, nguồn gói và kiến trúc của tệp Compose.",
            "blocks": [
              {
                "label": "Máy Harbor · quản trị",
                "note": "Dùng máy thử nghiệm riêng.",
                "lines": [
                  {
                    "seconds": 193,
                    "command": "sudo -i",
                    "explain": "Mở phiên quản trị.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Kiểm tra đúng máy và quyền trước khi thay đổi."
                  },
                  {
                    "seconds": 276,
                    "command": "mkdir -p /tools/docker",
                    "explain": "Tạo cây thư mục chứa script.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 276,
                    "command": "cd /tools/docker/",
                    "explain": "Vào thư mục Docker.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Trình soạn thảo · script cài Docker",
                "note": "Đây là các dòng trong script của video. Nếu máy đã có Docker và Compose phù hợp, bỏ qua cài lại.",
                "lines": [
                  {
                    "seconds": 277,
                    "command": "sudo apt update",
                    "explain": "Cập nhật chỉ mục APT.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 277,
                    "command": "sudo apt install -y apt-transport-https ca-certificates curl software-properties-common",
                    "explain": "Cài các gói hỗ trợ truy cập kho HTTPS.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 277,
                    "command": "curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg",
                    "explain": "Tải khóa ký của kho Docker và chuyển định dạng.",
                    "review": false,
                    "source": "editor",
                    "warning": "Xác minh nguồn khóa trước khi cài."
                  },
                  {
                    "seconds": 277,
                    "command": "echo \"deb [signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable\" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null",
                    "explain": "Ghi khai báo kho theo mã phiên bản Ubuntu.",
                    "review": false,
                    "source": "editor",
                    "warning": "Kiểm tra tệp đích trước khi thay đổi."
                  },
                  {
                    "seconds": 277,
                    "command": "sudo apt update",
                    "explain": "Đọc lại chỉ mục sau khi thêm kho.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 277,
                    "command": "sudo apt install -y docker-ce",
                    "explain": "Cài Docker Engine từ kho đã cấu hình.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 277,
                    "command": "sudo systemctl start docker",
                    "explain": "Khởi động dịch vụ Docker.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 277,
                    "command": "sudo systemctl enable docker",
                    "explain": "Cho phép dịch vụ tự chạy khi bật máy.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 277,
                    "command": "sudo curl -L \"https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)\" -o /usr/local/bin/docker-compose",
                    "explain": "Tải bản Compose độc lập phù hợp hệ điều hành và kiến trúc.",
                    "review": false,
                    "source": "editor",
                    "warning": "Bản latest thay đổi theo thời gian. Kiểm tra nguồn và phiên bản."
                  },
                  {
                    "seconds": 277,
                    "command": "sudo chmod +x /usr/local/bin/docker-compose",
                    "explain": "Cấp quyền thực thi cho tệp đã kiểm tra.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 277,
                    "command": "docker --version",
                    "explain": "In phiên bản Docker CLI.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 277,
                    "command": "docker-compose --version",
                    "explain": "Kiểm tra phiên bản Compose độc lập.",
                    "review": false,
                    "source": "editor"
                  }
                ]
              },
              {
                "label": "Máy Harbor · quản trị",
                "note": "Đối chiếu script đã chuẩn bị rồi mới áp dụng.",
                "lines": [
                  {
                    "seconds": 278,
                    "command": "nano docker-install.sh",
                    "explain": "Mở tệp script bằng nano.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 278,
                    "command": "chmod +x docker-install.sh",
                    "explain": "Đặt quyền thực thi.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 279,
                    "command": "sh docker-install.sh",
                    "explain": "Gọi sh đọc script.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Không chạy script chưa kiểm tra."
                  },
                  {
                    "seconds": 301,
                    "command": "apt install certbot -y",
                    "explain": "Cài Certbot để chuẩn bị chứng chỉ.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Chọn bộ cài và lấy chứng chỉ",
            "check": "Tệp harbor.yml đã được tạo từ mẫu. Kiểm tra chứng chỉ cấp đúng tên miền và ghi nhận đường dẫn tới chứng chỉ, khóa riêng.",
            "trouble": "Nếu xác minh HTTP thất bại, kiểm tra DNS, cổng 80 và dịch vụ đang chiếm cổng. Không mở rộng các cổng khác chỉ để thử.",
            "blocks": [
              {
                "label": "Máy Harbor · quản trị",
                "note": "Video lấy bản phát hành mới nhất tại thời điểm quay. Đối chiếu tên tệp thực tế trước khi giải nén.",
                "lines": [
                  {
                    "seconds": 309,
                    "command": "cd ..",
                    "explain": "Quay lại thư mục cha.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 312,
                    "command": "ls",
                    "explain": "Kiểm tra vị trí trước khi tạo thư mục mới.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 313,
                    "command": "mkdir harbor",
                    "explain": "Tạo nơi chứa bộ cài.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 313,
                    "command": "cd harbor/",
                    "explain": "Mở thư mục này.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 317,
                    "command": "curl -s https://api.github.com/repos/goharbor/harbor/releases/latest | grep browser_download_url | cut -d '\"' -f 4 | grep '\\.tgz$' | wget -i -",
                    "explain": "Lọc đường dẫn tệp tgz từ danh sách phát hành và tải bằng wget.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Xác minh nguồn và tệp đã tải. Bản latest có thể khác bản trong video."
                  },
                  {
                    "seconds": 334,
                    "command": "tar xvzf harbor-offline-installer-v2.10.0.tgz",
                    "explain": "Giải nén bộ cài ngoại tuyến v2.10.0 của ví dụ.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 341,
                    "command": "cd harbor/",
                    "explain": "Mở thư mục được giải nén.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 379,
                    "command": "cp harbor.yml.tmpl harbor.yml",
                    "explain": "Tạo cấu hình từ mẫu.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Không ghi đè tệp cấu hình đang dùng."
                  },
                  {
                    "seconds": 379,
                    "command": "export DOMAIN=\"REGISTRY_HOST\"",
                    "explain": "Thay REGISTRY_HOST bằng tên miền thật trước khi đặt biến.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 460,
                    "command": "export EMAIL=\"EMAIL_LAB\"",
                    "explain": "Thay EMAIL_LAB bằng địa chỉ liên hệ của bạn.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 460,
                    "command": "certbot certonly --standalone -d $DOMAIN --preferred-challenges http --agree-tos -m $EMAIL --keep-until-expiring",
                    "explain": "Certbot dùng chế độ standalone để thực hiện thử thách HTTP.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Tham số --agree-tos đồng ý điều khoản. Chỉ thực hiện khi có thẩm quyền và đã đọc điều khoản."
                  }
                ]
              }
            ]
          },
          {
            "title": "Cấu hình và khởi động Harbor",
            "check": "Các dịch vụ cần thiết hoạt động. Truy cập qua HTTPS bằng đúng tên miền đã cấu hình.",
            "trouble": "Nếu dịch vụ không khởi động, so sánh hostname, đường dẫn chứng chỉ, khóa và quyền đọc trong harbor.yml.",
            "blocks": [
              {
                "label": "Máy Harbor · thư mục bộ cài",
                "note": "Cấu hình hostname, TLS và mật khẩu riêng theo video. Giữ bí mật ngoài kho mã và không dùng mật khẩu mẫu.",
                "lines": [
                  {
                    "seconds": 507,
                    "command": "nano harbor.yml",
                    "explain": "Chỉnh harbor.yml, nhất là đường dẫn chứng chỉ và thư mục dữ liệu.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 512,
                    "command": "./prepare",
                    "explain": "Sinh cấu hình dịch vụ từ tệp đã chỉnh.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 522,
                    "command": "./install.sh",
                    "explain": "Khởi chạy chương trình cài đặt.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Xác nhận bộ cài đáng tin cậy và môi trường không có dữ liệu cần giữ."
                  },
                  {
                    "seconds": 538,
                    "command": "docker-compose ps",
                    "explain": "Xem trạng thái container do Compose quản lý.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Kiểm tra phân quyền bằng image ToDoList",
            "check": "Mở đúng dự án trên Harbor và kiểm tra repository todolist có tag v1.",
            "trouble": "Nếu báo unauthorized, phân biệt quyền đăng nhập với quyền push trong dự án đích và kiểm tra tên PROJECT.",
            "blocks": [
              {
                "label": "Máy khách · Docker",
                "note": "Tạo hoặc chọn dự án được phép ghi. Đặt quyền riêng tư phù hợp trước khi tải lên.",
                "lines": [
                  {
                    "seconds": 619,
                    "command": "docker login REGISTRY_HOST",
                    "explain": "Đăng nhập đúng tên miền Harbor.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Nhập thông tin xác thực trong phiên riêng, không lưu vào tài liệu."
                  },
                  {
                    "seconds": 629,
                    "command": "docker images",
                    "explain": "Xác định image nguồn todolist:v1.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 648,
                    "command": "docker tag todolist:v1 REGISTRY_HOST/PROJECT/todolist:v1",
                    "explain": "Gắn tên theo cấu trúc máy chủ, dự án, repository và tag.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 651,
                    "command": "docker images",
                    "explain": "Đối chiếu tag nguồn và tag đích trước khi gửi.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 659,
                    "command": "docker push REGISTRY_HOST/PROJECT/todolist:v1",
                    "explain": "Đẩy image vào dự án Harbor.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Kiểm tra image không chứa dữ liệu nhạy cảm và dự án không công khai ngoài ý muốn."
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "ref": "25",
        "title": "Sử dụng các thành phần khác của Docker",
        "text": "Bài không chỉ nói về network: còn dùng container làm môi trường build, mount dữ liệu, chạy MariaDB và chuyển cấu hình sang Compose. Phần cuối kiểm tra giao tiếp ứng dụng với database.",
        "points": [
          "Mount thư mục làm việc khi chạy container phục vụ build; dùng --rm cho container dùng xong bỏ.",
          "Chạy MariaDB, phân biệt cổng trong/ngoài và tránh trùng cổng host.",
          "Dữ liệu được mount để có thể dùng lại qua container khác."
        ],
        "code": "# compose.yaml cho frontend đã build\nservices:\n  web:\n    image: frontend-lab:dev\n    ports:\n      - \"127.0.0.1:8080:80\"\n# Chạy sau khi lưu file:\n# docker compose config\n# docker compose up -d\n# docker compose ps\n# docker compose logs --tail=30 web",
        "exercise": "Lưu phần YAML vào compose.yaml trong thư mục lab. Kiểm tra bằng compose config, khởi động và gọi HTTP; dùng compose down khi hoàn tất.",
        "verify": "Trạng thái service rõ ràng và HTTP hoạt động. Giải thích được dữ liệu nào nằm ở image, container và volume.",
        "warning": "docker compose down -v xóa volume do Compose quản lý; không thêm -v khi chưa xem dữ liệu.",
        "source": "https://docs.docker.com/compose/",
        "quiz": {
          "question": "localhost trong container web chỉ đến đâu?",
          "options": [
            "Chính network namespace của container đó.",
            "Luôn là laptop host.",
            "Bất kỳ container database nào."
          ],
          "correct": 0,
          "explanation": "Để gọi container khác trên network, thường dùng tên service và cổng nội bộ tương ứng."
        },
        "id": 27,
        "chapter": 5,
        "timeline": [
          {
            "time": "2:00",
            "seconds": 120,
            "text": "Mount thư mục làm việc khi chạy container phục vụ build; dùng --rm cho container dùng xong bỏ."
          },
          {
            "time": "3:58",
            "seconds": 238,
            "text": "Chạy MariaDB, phân biệt cổng trong/ngoài và tránh trùng cổng host."
          },
          {
            "time": "5:54",
            "seconds": 354,
            "text": "Dữ liệu được mount để có thể dùng lại qua container khác."
          },
          {
            "time": "7:43",
            "seconds": 463,
            "text": "Diễn giải cấu trúc Compose và chuyển cấu hình chạy sang YAML."
          },
          {
            "time": "12:03",
            "seconds": 723,
            "text": "So sánh compose ps với docker ps; kiểm tra network/kết nối giữa backend và database."
          }
        ],
        "videoId": "LWw0G22Su2k",
        "videoUrl": "https://www.youtube.com/watch?v=LWw0G22Su2k",
        "captionLanguage": "vi",
        "duration": "15:35",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Giữ dữ liệu MariaDB khi thay container",
        "labIntro": "Dùng máy Docker thử nghiệm và mã nguồn Shoeshop. Theo dõi tệp trên máy chủ, dữ liệu trong MariaDB và kết nối từ ứng dụng. DB_HOST và APP_IP là địa chỉ được thay thế.",
        "labRecap": {
          "question": "Vì sao container mới vẫn thấy cơ sở dữ liệu demo?",
          "answer": "MariaDB ghi vào thư mục gắn từ máy chủ. Khi container mới dùng lại đúng thư mục đó, dữ liệu cũ vẫn còn."
        },
        "lab": [
          {
            "title": "Build bằng Maven trong container",
            "check": "Thư mục dự án có kết quả build trong target sau khi container kết thúc.",
            "trouble": "Nếu không thấy kết quả, kiểm tra thư mục hiện tại có chứa pom.xml và tài khoản có quyền ghi.",
            "blocks": [
              {
                "label": "Máy Docker · thư mục dự án",
                "note": "-v gắn thư mục hiện tại vào /app. --workdir chọn nơi Maven chạy, còn --rm dọn container khi lệnh kết thúc.",
                "lines": [
                  {
                    "seconds": 47,
                    "command": "ls",
                    "explain": "Liệt kê tệp của dự án trước khi build.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 152,
                    "command": "docker run --rm -v `pwd`:/app --workdir=\"/app\" maven:3.5.3-jdk-8-alpine mvn install -DskipTests=true",
                    "explain": "Build Maven trong container dùng thư mục hiện tại của máy chủ. Container tự xóa khi kết thúc.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Bỏ qua kiểm thử nên build thành công chưa chứng minh ứng dụng hoạt động đúng."
                  },
                  {
                    "seconds": 182,
                    "command": "ls",
                    "explain": "Kiểm tra tệp sinh ra sau khi build.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Tạo dữ liệu thử qua cổng 3307",
            "check": "MariaDB liệt kê demo và thư mục trên máy chủ bắt đầu có dữ liệu.",
            "trouble": "Nếu không kết nối được, kiểm tra container đang chạy và phân biệt cổng máy chủ 3307 với cổng bên trong 3306.",
            "blocks": [
              {
                "label": "Máy Docker · shell",
                "note": "Dùng mật khẩu riêng cho máy lab. -P chọn cổng, -p yêu cầu nhập mật khẩu sau khi kết nối.",
                "lines": [
                  {
                    "seconds": 204,
                    "command": "mkdir -p /db/mariadb-1",
                    "explain": "Tạo thư mục dữ liệu trên máy chủ cho MariaDB.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 270,
                    "command": "docker run -v /db/mariadb-1/:/var/lib/mysql -e MYSQL_ROOT_PASSWORD=[REDACTED] -p 3307:3306 --name mariadb-1 -d mariadb:10.6",
                    "explain": "Chạy MariaDB với thư mục dữ liệu gắn từ máy chủ và ánh xạ cổng 3307. Đã che mật khẩu.",
                    "review": true,
                    "source": "terminal",
                    "warning": "[REDACTED] là phần đã che. Chỉ mở cổng cho mạng lab và tránh ghi mật khẩu vào lịch sử lệnh."
                  },
                  {
                    "seconds": 277,
                    "command": "docker ps",
                    "explain": "Kiểm tra container MariaDB đang chạy.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 286,
                    "command": "netstat -tlpn",
                    "explain": "Xem các cổng TCP đang lắng nghe và tiến trình tương ứng.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 310,
                    "command": "mysql -h DB_HOST -P 3307 -u root -p",
                    "explain": "Kết nối đến MariaDB trên cổng đã công bố. Nhập mật khẩu khi trình khách hỏi.",
                    "review": false,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "MariaDB · SQL",
                "note": "Thực hiện trong trình khách MariaDB. So sánh danh sách trước và sau khi tạo demo.",
                "lines": [
                  {
                    "seconds": 320,
                    "command": "show databases;",
                    "explain": "Liệt kê cơ sở dữ liệu trong MariaDB.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 325,
                    "command": "create database demo;",
                    "explain": "Tạo cơ sở dữ liệu demo để kiểm tra tính bền vững.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 325,
                    "command": "show databases;",
                    "explain": "Xác nhận cơ sở dữ liệu demo đã xuất hiện.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 331,
                    "command": "exit",
                    "explain": "Thoát trình khách MariaDB.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Máy Docker · shell",
                "note": "Sau khi thoát SQL, kiểm tra thư mục được gắn và tên container.",
                "lines": [
                  {
                    "seconds": 336,
                    "command": "ls /db/mariadb-1/",
                    "explain": "Kiểm tra dữ liệu MariaDB trong thư mục gắn từ máy chủ.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 347,
                    "command": "docker ps",
                    "explain": "Kiểm tra container trước khi xóa thử.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Đối chiếu dữ liệu sau khi tạo lại container",
            "check": "Danh sách vẫn chứa demo sau khi thay container.",
            "trouble": "Nếu dữ liệu biến mất, dừng ghi và đối chiếu đường dẫn gắn trên máy chủ với /var/lib/mysql.",
            "blocks": [
              {
                "label": "Máy Docker · shell",
                "note": "Chỉ thử với dữ liệu mẫu đã sao lưu. Giữ nguyên thư mục gắn bên ngoài.",
                "lines": [
                  {
                    "seconds": 351,
                    "command": "docker rm -f mariadb-1",
                    "explain": "Buộc xóa container thử nghiệm. Phải kiểm tra thư mục dữ liệu gắn ngoài trước thao tác này.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Xóa cưỡng bức container. Kiểm tra tên và dữ liệu lưu bên ngoài trước khi thao tác."
                  },
                  {
                    "seconds": 380,
                    "command": "docker run -v /db/mariadb-1/:/var/lib/mysql -e MYSQL_ROOT_PASSWORD=[REDACTED] -p 3307:3306 --name mariadb-1 -d mariadb:10.6",
                    "explain": "Tạo lại container dùng cùng thư mục dữ liệu. Đã che mật khẩu.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Không dùng chuỗi đã che làm mật khẩu. Không chia sẻ thông tin đăng nhập."
                  },
                  {
                    "seconds": 380,
                    "command": "mysql -h DB_HOST -P 3307 -u root -p",
                    "explain": "Kết nối lại sau khi tạo container mới.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "MariaDB · SQL",
                "note": "Kiểm tra trước khi chuyển sang Compose.",
                "lines": [
                  {
                    "seconds": 380,
                    "command": "show databases;",
                    "explain": "Kiểm tra cơ sở dữ liệu demo còn tồn tại sau khi tạo lại container.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 416,
                    "command": "exit",
                    "explain": "Thoát MariaDB để quay lại shell trên máy chủ.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Đưa MariaDB và Shoeshop vào Compose",
            "check": "Danh sách dịch vụ của dự án hiển thị cả ứng dụng và database.",
            "trouble": "Nếu ứng dụng không kết nối, đối chiếu tên dịch vụ và cổng trong application.properties với cấu hình Compose.",
            "blocks": [
              {
                "label": "Máy Docker · thư mục dự án",
                "note": "Video dùng docker-compose. Đối chiếu phần khai báo image, cổng và thư mục dữ liệu trong tệp trước khi chạy nền với -d.",
                "lines": [
                  {
                    "seconds": 463,
                    "command": "ls",
                    "explain": "Kiểm tra thư mục dự án trước khi tạo cấu hình Compose.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 511,
                    "command": "vi docker-compose.yml",
                    "explain": "Mở tệp Compose để khai báo các dịch vụ.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 514,
                    "command": "docker -v",
                    "explain": "Kiểm tra phiên bản Docker.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 596,
                    "command": "vi docker-compose.yml",
                    "explain": "Tiếp tục chỉnh cấu hình Compose cho MariaDB.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 598,
                    "command": "docker ps",
                    "explain": "Xem container đang chạy trước khi triển khai bằng Compose.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 604,
                    "command": "docker rm -f mariadb-1",
                    "explain": "Xóa container độc lập trước khi dùng Compose. Kiểm tra dữ liệu đã được lưu riêng.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Xóa cưỡng bức container. Kiểm tra tên và dữ liệu lưu bên ngoài trước khi thao tác."
                  },
                  {
                    "seconds": 612,
                    "command": "docker-compose up -d",
                    "explain": "Tạo và khởi chạy các dịch vụ Compose ở chế độ nền.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 620,
                    "command": "docker-compose ps",
                    "explain": "Kiểm tra trạng thái các dịch vụ của dự án.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Máy Docker · thư mục dự án",
                "note": "Thêm dịch vụ ứng dụng. Các dòng vi chỉ mở tệp, cần xem video để điền cấu hình tương ứng.",
                "lines": [
                  {
                    "seconds": 648,
                    "command": "vi docker-compose.yml",
                    "explain": "Mở lại cấu hình để bổ sung dịch vụ ứng dụng.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 670,
                    "command": "vi src/main/resources/application.properties",
                    "explain": "Kiểm tra tệp thuộc tính ứng dụng Java.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Không chia sẻ nội dung chứa thông tin kết nối."
                  },
                  {
                    "seconds": 671,
                    "command": "docker images",
                    "explain": "Xem image có sẵn cho dịch vụ ứng dụng.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 678,
                    "command": "vi docker-compose.yml",
                    "explain": "Điều chỉnh cấu hình Compose cho ứng dụng và cơ sở dữ liệu.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 725,
                    "command": "docker-compose up -d",
                    "explain": "Áp dụng thay đổi và khởi chạy các dịch vụ ở chế độ nền.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 740,
                    "command": "docker-compose ps",
                    "explain": "Kiểm tra các dịch vụ sau khi cập nhật.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 768,
                    "command": "vi docker-compose.yml",
                    "explain": "Xem lại cấu hình Compose trước khi kiểm tra mạng.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Kiểm tra mạng từ bên trong container",
            "check": "Hai container cùng mạng và bạn xác định được tài khoản của từng tiến trình. Ping chỉ thử đường mạng, cần kiểm tra thêm kết nối ứng dụng.",
            "trouble": "Nếu ping không phản hồi, kiểm tra IP hiện tại và mạng trong kết quả inspect. IP có thể đổi khi container được tạo lại.",
            "blocks": [
              {
                "label": "Máy Docker · shell",
                "note": "So sánh mục Networks. -it mở phiên tương tác trong container.",
                "lines": [
                  {
                    "seconds": 798,
                    "command": "docker inspect shoeshop-1",
                    "explain": "Xem cấu hình và thông tin mạng của container ứng dụng.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Kết quả inspect có thể chứa bí mật môi trường."
                  },
                  {
                    "seconds": 802,
                    "command": "docker inspect mariadb-1",
                    "explain": "Xem thông tin mạng của container cơ sở dữ liệu.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Không đăng toàn bộ cấu hình database."
                  },
                  {
                    "seconds": 828,
                    "command": "docker-compose ps",
                    "explain": "Đối chiếu tên của các container đang chạy.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 838,
                    "command": "docker exec -it shoeshop-1 sh",
                    "explain": "Mở shell trong container ứng dụng.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Container Shoeshop",
                "note": "Kiểm tra quyền tệp rồi trở về máy chủ.",
                "lines": [
                  {
                    "seconds": 856,
                    "command": "ls -l",
                    "explain": "Kiểm tra quyền và chủ sở hữu tệp trong /run.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 856,
                    "command": "whoami",
                    "explain": "Xem người dùng hiện tại của container ứng dụng.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 859,
                    "command": "exit",
                    "explain": "Thoát shell ứng dụng.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Máy Docker · shell",
                "note": "Mở shell của container database.",
                "lines": [
                  {
                    "seconds": 865,
                    "command": "docker exec -it mariadb-1 sh",
                    "explain": "Mở shell trong container MariaDB.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Container MariaDB",
                "note": "Trong video apk không có trên image này. Đối chiếu trình quản lý gói trước khi thử lệnh kế tiếp.",
                "lines": [
                  {
                    "seconds": 867,
                    "command": "whoami",
                    "explain": "Kiểm tra tài khoản trong container cơ sở dữ liệu.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 868,
                    "command": "apk update",
                    "explain": "Thử dùng apk. Shell báo không tìm thấy lệnh trên image này.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 870,
                    "command": "apt update",
                    "explain": "Cập nhật chỉ mục các gói bằng apt.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 889,
                    "command": "apt install iputils-ping -y",
                    "explain": "Cài công cụ ping trong container MariaDB.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Thao tác làm thay đổi container thử nghiệm."
                  },
                  {
                    "seconds": 903,
                    "command": "ping APP_IP",
                    "explain": "Kiểm tra đường mạng đến địa chỉ IP container trong môi trường lab.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Thay APP_IP bằng địa chỉ nội bộ của ứng dụng. Dừng bằng Ctrl+C."
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "ref": "26",
        "title": "Triển khai GitLab CI/CD dự án Docker",
        "text": "Bài tái sử dụng runner và pipeline cũ, đổi sang build/push/pull/run Docker trên nhánh staging. Tác giả đặt tên image gắn tag Git và short commit SHA để truy vết phiên bản.",
        "points": [
          "Chuẩn bị nhánh staging và runner đã có từ phần trước.",
          "Cho runner quyền thao tác Docker theo môi trường lab.",
          "Khai báo tên image và biến registry; dùng tag cùng CI_COMMIT_SHORT_SHA."
        ],
        "code": "# Đoạn shell minh họa; chạy trên runner lab đã có builder riêng\nIMAGE=\"$CI_REGISTRY_IMAGE:$CI_COMMIT_SHA\"\nprintf '%s' \"$CI_REGISTRY_PASSWORD\" | docker login \\\n  \"$CI_REGISTRY\" --username \"$CI_REGISTRY_USER\" --password-stdin\ndocker build -t \"$IMAGE\" .\n# Thêm test image thích hợp trước push\ndocker push \"$IMAGE\"",
        "exercise": "Viết pipeline riêng cho repo ứng dụng lab: build → test image → push → deploy staging → kiểm tra HTTP. Ghi commit và digest vào nhật ký release.",
        "verify": "Artifact triển khai khớp image đã test; một build thất bại không được đưa lên staging.",
        "warning": "Docker socket có thể cho quyền mạnh trên host. Không cấp nó cho job/branch không tin cậy để làm ví dụ chạy được.",
        "source": "https://docs.gitlab.com/ci/docker/using_docker_build/",
        "quiz": {
          "question": "Vì sao dùng tag commit SHA?",
          "options": [
            "Để liên hệ image với phiên bản mã nguồn.",
            "Để không cần registry.",
            "Để image tự sửa lỗi."
          ],
          "correct": 0,
          "explanation": "Tag commit giúp truy vết; bổ sung digest khi cần định danh nội dung bất biến."
        },
        "id": 28,
        "chapter": 5,
        "timeline": [
          {
            "time": "0:20",
            "seconds": 20,
            "text": "Chuẩn bị nhánh staging và runner đã có từ phần trước."
          },
          {
            "time": "1:40",
            "seconds": 100,
            "text": "Cho runner quyền thao tác Docker theo môi trường lab."
          },
          {
            "time": "3:50",
            "seconds": 230,
            "text": "Khai báo tên image và biến registry; dùng tag cùng CI_COMMIT_SHORT_SHA."
          },
          {
            "time": "8:38",
            "seconds": 518,
            "text": "Tạo tag để chạy thử, xem tên phiên bản đã push lên registry."
          },
          {
            "time": "10:23",
            "seconds": 623,
            "text": "Đăng nhập registry trên server deploy, pull đúng image rồi chạy container và đọc log."
          }
        ],
        "videoId": "LszmWAuIkMo",
        "videoUrl": "https://www.youtube.com/watch?v=LszmWAuIkMo",
        "captionLanguage": "vi",
        "duration": "13:19",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Đóng gói và triển khai Shoeshop bằng GitLab CI",
        "labIntro": "Chuẩn bị runner riêng cho lab và registry thử nghiệm. Phân biệt lệnh trên runner với nội dung Dockerfile, cấu hình CI và dòng được job in lại.",
        "labRecap": {
          "question": "Làm sao biết staging dùng đúng phiên bản vừa build?",
          "answer": "Đối chiếu tên image và tag ở các bước build, push và pull. Tag gắn với commit giúp truy ngược lần phát hành."
        },
        "lab": [
          {
            "title": "Kiểm tra quyền của runner",
            "check": "Phiên runner mới xem được danh sách container mà không gặp lỗi truy cập socket.",
            "trouble": "Nếu còn lỗi quyền, xác nhận đúng tài khoản thực thi job và đã tạo phiên mới sau khi đổi nhóm.",
            "blocks": [
              {
                "label": "Máy runner · shell",
                "note": "Quan sát lỗi truy cập Docker trước khi đổi quyền.",
                "lines": [
                  {
                    "seconds": 79,
                    "command": "su gitlab-runner",
                    "explain": "Chuyển sang tài khoản GitLab Runner.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 80,
                    "command": "docker ps",
                    "explain": "Thử truy cập Docker từ tài khoản runner. Máy báo thiếu quyền truy cập socket.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 95,
                    "command": "exit",
                    "explain": "Quay lại phiên quản trị.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Máy runner · quản trị",
                "note": "-aG thêm nhóm phụ mà vẫn giữ các nhóm trước đó.",
                "lines": [
                  {
                    "seconds": 103,
                    "command": "usermod -aG docker gitlab-runner",
                    "explain": "Thêm runner vào nhóm docker. Chỉ cấp quyền này trên máy lab đáng tin cậy vì runner có thể điều khiển daemon Docker.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Nhóm docker có quyền kiểm soát rất rộng trên máy chủ. Chỉ dùng runner cô lập với mã tin cậy."
                  },
                  {
                    "seconds": 114,
                    "command": "su gitlab-runner",
                    "explain": "Mở phiên runner mới để nhận quyền nhóm.",
                    "review": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 116,
                    "command": "docker ps",
                    "explain": "Kiểm tra lại quyền truy cập Docker sau khi đổi nhóm.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Đọc pipeline cũ và Dockerfile",
            "check": "Bạn phân biệt được tệp JAR mà pipeline cũ sao chép với image do Dockerfile mới tạo.",
            "trouble": "Nếu build thất bại, kiểm tra thư mục làm việc, image nền và trình quản lý gói của từng giai đoạn.",
            "blocks": [
              {
                "label": "Trình soạn thảo · CI cũ",
                "note": "Các dòng trích từ nhiều job khác nhau, chỉ dùng đối chiếu cách triển khai JAR cũ. Đã lược bỏ dòng dừng cưỡng bức.",
                "lines": [
                  {
                    "seconds": 125,
                    "command": "sudo cp target/$projectname-$version.jar $projectpath",
                    "explain": "Trong cấu hình CI cũ, chép tệp JAR đã build vào thư mục dự án.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 125,
                    "command": "sleep 20",
                    "explain": "Trong job xem log của cấu hình cũ, chờ 20 giây trước khi đọc nhật ký.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 126,
                    "command": "sudo chown -R $projectuser. $projectpath",
                    "explain": "Trong cấu hình cũ, đổi chủ sở hữu thư mục dự án. Kiểm tra dấu chấm và giá trị biến.",
                    "review": true,
                    "source": "editor",
                    "warning": "-R áp dụng cho toàn bộ cây thư mục. Kiểm tra đích và các biến trước khi thay đổi quyền."
                  },
                  {
                    "seconds": 127,
                    "command": "sudo su $projectuser -c \"cd $projectpath; nohup java -jar $projectname-$version.jar > nohup.out 2>&1 &\"",
                    "explain": "Trong cấu hình cũ, khởi động JAR dưới tài khoản dự án.",
                    "review": true,
                    "source": "editor",
                    "warning": "Đây là đoạn trong script. Kiểm tra tài khoản, thư mục đích và tiến trình đang chạy trước khi thay phiên bản."
                  },
                  {
                    "seconds": 130,
                    "command": "sudo su $projectuser -c \"cd $projectpath; tail -n 10000 nohup.out\"",
                    "explain": "Trong cấu hình cũ, đọc phần cuối nhật ký ứng dụng.",
                    "review": true,
                    "source": "editor",
                    "warning": "Nhật ký có thể chứa dữ liệu nhạy cảm."
                  },
                  {
                    "seconds": 131,
                    "command": "mvn install -DskipTests=true",
                    "explain": "Trong cấu hình cũ, đóng gói bằng Maven và bỏ qua bước chạy kiểm thử.",
                    "review": true,
                    "source": "editor",
                    "warning": "Bỏ qua kiểm thử nên build thành công chưa chứng minh ứng dụng hoạt động đúng."
                  }
                ]
              },
              {
                "label": "Trình soạn thảo · Dockerfile",
                "note": "RUN là chỉ thị trong Dockerfile. Đối chiếu từng stage với video thay vì ghép các dòng thành tệp hoàn chỉnh.",
                "lines": [
                  {
                    "seconds": 185,
                    "command": "RUN mvn install -DskipTests=true",
                    "explain": "Trong Dockerfile, build dự án bằng Maven và bỏ qua kiểm thử.",
                    "review": true,
                    "source": "editor",
                    "warning": "Bỏ qua kiểm thử nên build thành công chưa chứng minh ứng dụng hoạt động đúng."
                  },
                  {
                    "seconds": 185,
                    "command": "RUN adduser -D shoeshop",
                    "explain": "Tạo người dùng cho ứng dụng trong image.",
                    "review": true,
                    "source": "editor"
                  },
                  {
                    "seconds": 185,
                    "command": "RUN apk add openjdk8",
                    "explain": "Cài OpenJDK 8 trong image Alpine.",
                    "review": true,
                    "source": "editor"
                  },
                  {
                    "seconds": 185,
                    "command": "RUN chown -R shoeshop:shoeshop /run",
                    "explain": "Chuyển quyền sở hữu thư mục /run trong image cho tài khoản shoeshop.",
                    "review": true,
                    "source": "editor",
                    "warning": "-R áp dụng cho toàn bộ cây thư mục. Kiểm tra đích và các biến trước khi thay đổi quyền."
                  }
                ]
              },
              {
                "label": "Máy runner · shell",
                "note": "Kiểm tra tên và tag image đang có.",
                "lines": [
                  {
                    "seconds": 241,
                    "command": "docker images",
                    "explain": "Xem danh sách image hiện có trên máy lab.",
                    "review": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Đẩy image rồi cập nhật staging",
            "check": "Kiểm tra job staging dùng đúng tag, container chạy và ứng dụng trả lời qua cổng dự kiến.",
            "trouble": "Nếu pull bị từ chối, kiểm tra quyền truy cập registry của job và đối chiếu tên image với job push.",
            "blocks": [
              {
                "label": "Trình soạn thảo · GitLab CI",
                "note": "Lệnh xác thực đã lược bỏ. Dùng thông tin đăng nhập riêng của CI và kiểm tra phạm vi biến trước khi push.",
                "lines": [
                  {
                    "seconds": 447,
                    "command": "sleep 20",
                    "explain": "Trong cấu hình CI, chờ 20 giây trước bước tiếp theo.",
                    "review": true,
                    "source": "editor"
                  },
                  {
                    "seconds": 460,
                    "command": "docker build -t $DOCKER_IMAGE .",
                    "explain": "Build image từ thư mục làm việc và dùng tag được thiết lập trong biến CI.",
                    "review": true,
                    "source": "editor"
                  },
                  {
                    "seconds": 511,
                    "command": "docker push $DOCKER_IMAGE",
                    "explain": "Đẩy image lên registry bằng tên lưu trong biến CI.",
                    "review": true,
                    "source": "editor",
                    "warning": "Chỉ đẩy lên registry thử nghiệm được phép."
                  }
                ]
              },
              {
                "label": "Trình soạn thảo · job triển khai",
                "note": "Đối chiếu biến tên container và cổng 8080 trên máy đích.",
                "lines": [
                  {
                    "seconds": 666,
                    "command": "docker pull $DOCKER_IMAGE",
                    "explain": "Tải image được chọn trong biến CI về máy triển khai.",
                    "review": true,
                    "source": "editor"
                  },
                  {
                    "seconds": 667,
                    "command": "docker rm -f $DOCKER_CONTAINER",
                    "explain": "Buộc xóa container cũ trước khi triển khai. Kiểm tra kỹ giá trị biến chỉ đích.",
                    "review": true,
                    "source": "editor",
                    "warning": "Xóa cưỡng bức container. Kiểm tra tên và dữ liệu lưu bên ngoài trước khi thao tác."
                  },
                  {
                    "seconds": 691,
                    "command": "docker run --name $DOCKER_CONTAINER -dp 8080:8080 $DOCKER_IMAGE",
                    "explain": "Khởi chạy bản triển khai mới và ánh xạ cổng 8080 của máy chủ vào cùng cổng trong container.",
                    "review": true,
                    "source": "editor"
                  }
                ]
              },
              {
                "label": "Nhật ký CI · dòng job in lại",
                "note": "Đây là dấu vết trong job, không phải lệnh gõ thủ công.",
                "lines": [
                  {
                    "seconds": 759,
                    "command": "docker logs $DOCKER_CONTAINER",
                    "explain": "Đọc nhật ký container trong job của GitLab.",
                    "review": true,
                    "source": "ci_trace",
                    "warning": "Che dữ liệu nhạy cảm trước khi chia sẻ log."
                  }
                ]
              }
            ]
          }
        ]
      }
    ],
    "id": 5
  },
  {
    "title": "Jenkins",
    "en": "Jenkins Pipelines",
    "intro": "Xây dựng pipeline dưới dạng mã và hiểu nơi từng bước thực thi. Từ agent đến credentials và cổng duyệt, mục tiêu là một quy trình rõ quyền và dễ quan sát.",
    "goals": [
      "Phân biệt controller, agent và workspace.",
      "Viết Jenkinsfile có stage và phép kiểm tra thật.",
      "Quản lý parameters, credentials và các bước duyệt."
    ],
    "lessons": [
      {
        "ref": "27",
        "title": "Jenkins là gì? Jenkins để làm gì?",
        "text": "Bài giới thiệu Jenkins như công cụ tự động hóa, không chỉ là công cụ CI/CD. Tác giả so sánh bối cảnh dùng với GitLab CI và giải thích vai trò kiến thức lập trình/Groovy khi đi xa hơn.",
        "points": [
          "Gợi ý xem tổng quan, làm theo rồi tự ghi lại để hiểu tư duy.",
          "Cân nhắc công cụ quản lý source và nhu cầu automation khi chọn Jenkins.",
          "Định nghĩa Jenkins và hệ sinh thái plugin."
        ],
        "code": "# Trên agent lab dự kiến dùng cho job\nwhoami\npwd\ngit --version\njava -version\n# Chỉ kiểm tra tool thực sự cần cho dự án\n# docker version",
        "exercise": "Vẽ sơ đồ controller, agent, repository, registry và máy deploy. Ghi credential cần ở từng đường kết nối.",
        "verify": "Giải thích job chạy ở máy nào, bằng user nào và artifact được giữ ở đâu.",
        "warning": "Không mặc định chạy mọi build trên controller hoặc dùng tài khoản hệ thống quyền cao cho tiện.",
        "source": "https://www.jenkins.io/doc/book/using/using-agents/",
        "quiz": {
          "question": "Workspace của job nằm ở đâu?",
          "options": [
            "Trên node/agent đang thực thi job theo cấu hình.",
            "Luôn ở laptop người bấm Build.",
            "Trong trình duyệt."
          ],
          "correct": 0,
          "explanation": "Cần đọc log node/workspace để biết nơi thật sự chạy từng bước."
        },
        "id": 29,
        "chapter": 6,
        "timeline": [
          {
            "time": "1:16",
            "seconds": 76,
            "text": "Gợi ý xem tổng quan, làm theo rồi tự ghi lại để hiểu tư duy."
          },
          {
            "time": "1:52",
            "seconds": 112,
            "text": "Cân nhắc công cụ quản lý source và nhu cầu automation khi chọn Jenkins."
          },
          {
            "time": "3:07",
            "seconds": 187,
            "text": "Định nghĩa Jenkins và hệ sinh thái plugin."
          },
          {
            "time": "3:46",
            "seconds": 226,
            "text": "Groovy phục vụ pipeline; phần học tiếp gồm deployment, delivery và ứng dụng khác."
          }
        ],
        "videoId": "CerVEwjMiRE",
        "videoUrl": "https://www.youtube.com/watch?v=CerVEwjMiRE",
        "captionLanguage": "vi",
        "duration": "4:55",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video."
      },
      {
        "ref": "28",
        "title": "Cài đặt Jenkins và các chức năng chính",
        "text": "Video chuẩn bị server và cài Jenkins, cấu hình hostname/reverse proxy rồi đi qua giao diện quản trị. Phần này giới thiệu nơi quản lý tools, plugins, nodes, security và credentials.",
        "points": [
          "Tạo/chạy script cài Jenkins trong môi trường server của bài.",
          "Thêm hosts để các máy phân giải được tên Jenkins nội bộ.",
          "Hoàn thành thiết lập tài khoản và URL trên giao diện phiên bản lúc quay."
        ],
        "code": "# Với Linux package/systemd trên Ubuntu lab sau khi cài theo tài liệu\nsystemctl status jenkins --no-pager\njournalctl -u jenkins -n 50 --no-pager\nss -lnt\n# Kiểm tra cổng theo cấu hình thực tế\ncurl -I http://127.0.0.1:8080",
        "exercise": "Lập kế hoạch JENKINS_HOME, port, TLS/reverse proxy và backup. Cài trên VM lab, hoàn thành setup và chạy một job không dùng credential nhạy cảm.",
        "verify": "Jenkins hoạt động sau restart, dữ liệu còn nguyên và agent chạy được job đơn giản.",
        "warning": "Không công khai mật khẩu setup hoặc bản backup JENKINS_HOME. Không phơi instance chưa setup ra internet.",
        "source": "https://www.jenkins.io/doc/book/installing/",
        "quiz": {
          "question": "Thành phần nào cần bảo vệ/backup để giữ cấu hình Jenkins?",
          "options": [
            "Chỉ file index.html.",
            "JENKINS_HOME và các thành phần phụ thuộc theo cấu hình.",
            "Không cần, container luôn tự giữ."
          ],
          "correct": 1,
          "explanation": "Cấu hình và nhiều dữ liệu quan trọng thuộc JENKINS_HOME; quy trình backup còn cần xử lý secrets và storage đúng cách."
        },
        "id": 30,
        "chapter": 6,
        "timeline": [
          {
            "time": "2:04",
            "seconds": 124,
            "text": "Tạo/chạy script cài Jenkins trong môi trường server của bài."
          },
          {
            "time": "3:34",
            "seconds": 214,
            "text": "Thêm hosts để các máy phân giải được tên Jenkins nội bộ."
          },
          {
            "time": "5:20",
            "seconds": 320,
            "text": "Hoàn thành thiết lập tài khoản và URL trên giao diện phiên bản lúc quay."
          },
          {
            "time": "7:04",
            "seconds": 424,
            "text": "Cấu hình Nginx cho hostname/port của Jenkins."
          },
          {
            "time": "8:41",
            "seconds": 521,
            "text": "Giới thiệu plugins, nodes/agent, security, credentials và users."
          }
        ],
        "videoId": "nFg_F0rlMhs",
        "videoUrl": "https://www.youtube.com/watch?v=nFg_F0rlMhs",
        "captionLanguage": "vi",
        "duration": "12:30",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Chuẩn bị máy Jenkins và cấu hình Nginx",
        "labIntro": "Dùng máy ảo Ubuntu có console dự phòng. Thay USER, HOST và JENKINS_HOST theo lab. Java và kho gói trong video thuộc môi trường ghi hình.",
        "labRecap": {
          "question": "Dịch vụ đã chạy nhưng tên miền không mở được thì kiểm tra gì?",
          "answer": "Kiểm tra ánh xạ tên máy, cổng Jenkins lắng nghe và đích chuyển tiếp trong Nginx. Mỗi chặng có thể lỗi độc lập."
        },
        "lab": [
          {
            "title": "Phân biệt máy gốc và máy Jenkins",
            "check": "Bạn đăng nhập đúng máy Jenkins, xác nhận địa chỉ IP và mở được thư mục bộ cài.",
            "trouble": "Nếu SSH mất kết nối sau khi áp dụng mạng, dùng console để kiểm tra lại địa chỉ và cấu hình Netplan.",
            "blocks": [
              {
                "label": "Máy nguồn · Ubuntu",
                "note": "Đối chiếu tên máy và địa chỉ riêng của máy ảo. Các lệnh vi mở tệp để chỉnh thủ công.",
                "lines": [
                  {
                    "seconds": 60,
                    "command": "sudo -i",
                    "explain": "Mở phiên quản trị trên dev-server.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Bạn đang chuyển sang phiên quản trị. Kiểm tra tên máy trước khi chỉnh cấu hình."
                  },
                  {
                    "seconds": 67,
                    "command": "vi /etc/netplan/00-installer-config.yaml",
                    "explain": "Mở cấu hình Netplan trên máy mới sao chép.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 80,
                    "command": "vi /etc/hostname",
                    "explain": "Đổi tên máy trong tệp hostname.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 89,
                    "command": "netplan apply",
                    "explain": "Áp dụng cấu hình mạng đã chỉnh trên dev-server. Phiên điều khiển từ xa có thể mất kết nối.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Thay đổi mạng có thể ngắt SSH. Chuẩn bị quyền truy cập console trước."
                  }
                ]
              },
              {
                "label": "PowerShell",
                "note": "Thay USER và HOST bằng tài khoản và địa chỉ của máy Jenkins.",
                "lines": [
                  {
                    "seconds": 98,
                    "command": "ssh USER@HOST",
                    "explain": "Kết nối từ PowerShell đến máy Jenkins.",
                    "review": false,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Máy Jenkins · Ubuntu",
                "note": "Kiểm tra đúng máy rồi tạo thư mục chứa script.",
                "lines": [
                  {
                    "seconds": 101,
                    "command": "sudo -i",
                    "explain": "Mở phiên quản trị trên jenkins-server.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Bạn đang chuyển sang phiên quản trị. Kiểm tra tên máy trước khi chỉnh cấu hình."
                  },
                  {
                    "seconds": 105,
                    "command": "ip a",
                    "explain": "Kiểm tra các địa chỉ mạng của máy Jenkins.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 118,
                    "command": "mkdir -p /tools/jenkins",
                    "explain": "Tạo thư mục chứa bộ cài Jenkins.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 119,
                    "command": "cd /tools/jenkins/",
                    "explain": "Chuyển sang thư mục đã tạo.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Đọc script và kiểm tra dịch vụ",
            "check": "Kiểm tra trạng thái Jenkins và phân biệt khởi động ngay với tự chạy ở lần bật máy sau.",
            "trouble": "Nếu dịch vụ không lên, kiểm tra phiên bản Java phù hợp với gói Jenkins và nguồn gói đã cấu hình.",
            "blocks": [
              {
                "label": "Trình soạn thảo · script cài đặt",
                "note": "Trích đoạn không đầy đủ. Phần thêm kho và khóa cũ đã lược bỏ. Chỉ tham khảo thứ tự cài đặt và quản lý dịch vụ.",
                "lines": [
                  {
                    "seconds": 170,
                    "command": "apt install openjdk-11-jdk -y",
                    "explain": "Cài JDK 11 theo môi trường được dùng trong bài giảng.",
                    "review": false,
                    "source": "editor",
                    "warning": "Không mặc định JDK 11 phù hợp với bản Jenkins đang dùng."
                  },
                  {
                    "seconds": 170,
                    "command": "java --version",
                    "explain": "Kiểm tra phiên bản Java trong script cài đặt.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 170,
                    "command": "apt-get update",
                    "explain": "Cập nhật danh mục gói từ các nguồn đã cấu hình.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 170,
                    "command": "apt install jenkins -y",
                    "explain": "Cài gói Jenkins và tự chấp nhận yêu cầu xác nhận.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 170,
                    "command": "systemctl start jenkins",
                    "explain": "Khởi động dịch vụ Jenkins.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 170,
                    "command": "systemctl enable jenkins",
                    "explain": "Đặt dịch vụ Jenkins tự khởi động cùng hệ thống.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 170,
                    "command": "ufw allow 8080",
                    "explain": "Mở cổng 8080 qua UFW trong môi trường lab. Kiểm tra phạm vi truy cập trước khi áp dụng.",
                    "review": false,
                    "source": "editor",
                    "warning": "Giới hạn truy cập cổng quản trị trong mạng lab."
                  }
                ]
              },
              {
                "label": "Máy Jenkins · shell",
                "note": "Mở và kiểm tra toàn bộ script riêng của máy lab trước khi chạy. Không ghép các dòng trích ở trên thành bộ cài.",
                "lines": [
                  {
                    "seconds": 176,
                    "command": "vi jenkins-install.sh",
                    "explain": "Mở script cài đặt trong vi.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 179,
                    "command": "chmod +x jenkins-install.sh",
                    "explain": "Thêm quyền thực thi cho script cài đặt.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 182,
                    "command": "sh jenkins-install.sh",
                    "explain": "Gọi trình thông dịch sh để chạy script trong video. Cần kiểm tra nội dung script trước.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Chỉ chạy script đã xác minh nội dung và nguồn gốc."
                  },
                  {
                    "seconds": 194,
                    "command": "systemctl status jenkins",
                    "explain": "Kiểm tra trạng thái dịch vụ Jenkins.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Đối chiếu tên máy và reverse proxy",
            "check": "Giao diện Jenkins mở qua tên máy lab. Xác nhận có thể xem danh sách node và công cụ trong giao diện quản trị.",
            "trouble": "Nếu truy cập trực tiếp được nhưng qua Nginx lỗi, kiểm tra tên miền, địa chỉ và cổng dịch vụ đích.",
            "blocks": [
              {
                "label": "Máy Jenkins",
                "note": "Kiểm tra ánh xạ tên máy cục bộ.",
                "lines": [
                  {
                    "seconds": 222,
                    "command": "vi /etc/hosts",
                    "explain": "Mở bảng ánh xạ địa chỉ và tên máy trên jenkins-server.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Máy lab",
                "note": "Kiểm tra máy này phân giải được tên Jenkins.",
                "lines": [
                  {
                    "seconds": 270,
                    "command": "vi /etc/hosts",
                    "explain": "Chỉnh bảng ánh xạ tương ứng trên lab-server.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Máy Jenkins · Nginx",
                "note": "Thay JENKINS_HOST bằng tên miền lab. Xem video để đối chiếu nội dung chuyển tiếp trong tệp cấu hình.",
                "lines": [
                  {
                    "seconds": 398,
                    "command": "apt install nginx -y",
                    "explain": "Cài Nginx và tự chấp nhận yêu cầu xác nhận.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 407,
                    "command": "cd /etc/nginx/",
                    "explain": "Mở thư mục cấu hình Nginx.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 408,
                    "command": "ls",
                    "explain": "Xem các thư mục và tệp cấu hình Nginx.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 443,
                    "command": "vi conf.d/JENKINS_HOST.conf",
                    "explain": "Mở tệp cấu hình Nginx cho tên miền Jenkins của lab.",
                    "review": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 450,
                    "command": "systemctl restart nginx",
                    "explain": "Khởi động lại Nginx sau khi chỉnh cấu hình.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Kiểm tra cấu hình trước khi khởi động lại. Dịch vụ có thể gián đoạn."
                  },
                  {
                    "seconds": 451,
                    "command": "vi conf.d/JENKINS_HOST.conf",
                    "explain": "Mở lại tệp cấu hình sau lần khởi động lại Nginx.",
                    "review": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 507,
                    "command": "ls /var/lib/jenkins/",
                    "explain": "Xem nội dung thư mục dữ liệu Jenkins. Một số khung trước OCR viết hoa chữ l của lib.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "ref": "29",
        "title": "Jenkins CI/CD (Continuous Deployment)",
        "text": "Bài triển khai tự động backend trên lab server, kết nối Jenkins với GitLab rồi dựng Jenkinsfile. Nội dung gồm agent, webhook, quyền và xử lý tiến trình.",
        "points": [
          "Tạo node cho lab server và kết nối bằng Jenkins agent.",
          "Cấu hình GitLab connection/API token và thông tin lấy source.",
          "Dùng main cho ví dụ Jenkins; cấu hình webhook để nhận thay đổi từ GitLab."
        ],
        "code": "# Lệnh quan sát trên lab server sau pipeline backend\nps -ef | grep java\nls -l <thu-muc-deploy>\ntail -n 50 <file-log-ung-dung>\n# Jenkinsfile trong bài điều phối build/copy/permission/run;\n# đối chiếu agent, webhook và credential trước khi thử.",
        "exercise": "Theo video, vẽ sơ đồ Jenkins controller, lab agent và GitLab. Tạo pipeline backend chạy trên node lab, ghi lại branch main, webhook và các bước build/copy/chown/run.",
        "verify": "Thay đổi đúng branch kích hoạt job, artifact tới đúng server/user và ứng dụng phản hồi sau triển khai.",
        "warning": "Ví dụ không phải pipeline production đầy đủ: quyền deploy, kiểm thử ứng dụng và rollback cần được thiết kế theo dự án.",
        "source": "https://www.jenkins.io/doc/book/pipeline/jenkinsfile/",
        "quiz": {
          "question": "Jenkinsfile trên đã deploy ứng dụng chưa?",
          "options": [
            "Rồi, vì job thành công.",
            "Chưa, nó build/check/archive artifact.",
            "Rồi, vì có agent label."
          ],
          "correct": 1,
          "explanation": "Cần một bước triển khai thực sự tới môi trường đích và kiểm tra sau đó."
        },
        "id": 31,
        "chapter": 6,
        "timeline": [
          {
            "time": "3:59",
            "seconds": 239,
            "text": "Tạo node cho lab server và kết nối bằng Jenkins agent."
          },
          {
            "time": "11:31",
            "seconds": 691,
            "text": "Cấu hình GitLab connection/API token và thông tin lấy source."
          },
          {
            "time": "15:45",
            "seconds": 945,
            "text": "Dùng main cho ví dụ Jenkins; cấu hình webhook để nhận thay đổi từ GitLab."
          },
          {
            "time": "19:53",
            "seconds": 1193,
            "text": "Viết Jenkinsfile/Groovy; khai báo thông tin user, app, đường dẫn và script."
          },
          {
            "time": "26:24",
            "seconds": 1584,
            "text": "Build, copy artifact, đổi owner, xử lý process cũ, chạy ứng dụng và kiểm tra log."
          }
        ],
        "videoId": "8ujz58xmMFI",
        "videoUrl": "https://www.youtube.com/watch?v=8ujz58xmMFI",
        "captionLanguage": "vi",
        "duration": "32:09",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Kết nối Jenkins agent và tự động triển khai JAR",
        "labIntro": "Chuẩn bị Jenkins controller, máy lab, GitLab và kho mã thử nghiệm. JENKINS_HOST là tên máy của bạn. Mã xác thực agent đã được lược bỏ.",
        "labRecap": {
          "question": "Vì sao build thành công nhưng ứng dụng vẫn chạy bản cũ?",
          "answer": "Build chỉ tạo JAR. Kiểm tra tiếp máy được chọn, đường dẫn triển khai, quyền tài khoản và tiến trình đang phục vụ."
        },
        "lab": [
          {
            "title": "Chuẩn bị Java và tài khoản agent",
            "check": "Máy lab có tài khoản jenkins, thư mục làm việc và phiên bản Java phù hợp với controller.",
            "trouble": "Nếu có nhiều bản Java, kiểm tra bản mặc định trong phiên của người dùng chạy agent.",
            "blocks": [
              {
                "label": "Jenkins controller",
                "note": "Ghi nhận phiên bản Java trên máy điều phối.",
                "lines": [
                  {
                    "seconds": 119,
                    "command": "java -version",
                    "explain": "Kiểm tra phiên bản Java trên jenkins-server.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Máy lab · Ubuntu",
                "note": "So sánh Java hai máy. Phiên bản 11 thuộc môi trường ghi hình.",
                "lines": [
                  {
                    "seconds": 138,
                    "command": "java -version",
                    "explain": "Kiểm tra phiên bản Java hiện có trên lab-server.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 148,
                    "command": "apt install openjdk-11-jdk -y",
                    "explain": "Cài JDK 11 trên máy lab-server theo môi trường của bài giảng.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 182,
                    "command": "java -version",
                    "explain": "Xem lại Java mặc định sau khi cài JDK.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 182,
                    "command": "update-alternatives --config java",
                    "explain": "Mở danh sách để chọn phiên bản Java mặc định.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Việc đổi Java mặc định có thể ảnh hưởng ứng dụng khác."
                  },
                  {
                    "seconds": 198,
                    "command": "java -version",
                    "explain": "Xác nhận phiên bản Java sau khi chọn.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 225,
                    "command": "adduser jenkins",
                    "explain": "Tạo tài khoản jenkins trên máy lab-server. Không ghi lại thông tin đăng nhập.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 292,
                    "command": "mkdir /var/lib/jenkins",
                    "explain": "Tạo thư mục làm việc của Jenkins trên lab-server.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Xác định thư mục và kết nối agent",
            "check": "Node hiển thị online trong Jenkins và tài khoản agent có quyền ghi vào thư mục làm việc.",
            "trouble": "Nếu agent không lên, kiểm tra phân giải tên controller, cổng kết nối, Java và quyền của thư mục agent.",
            "blocks": [
              {
                "label": "Jenkins controller",
                "note": "Đối chiếu vị trí dữ liệu và cổng lắng nghe.",
                "lines": [
                  {
                    "seconds": 299,
                    "command": "ls /var/lib/jenkins/",
                    "explain": "Xem nội dung thư mục dữ liệu trên jenkins-server.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 345,
                    "command": "netstat -tlpun",
                    "explain": "Xem các cổng TCP và UDP đang lắng nghe trên jenkins-server.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Máy lab · agent",
                "note": "Dùng hướng dẫn kết nối riêng trong trang node của bạn. Đã lược bỏ lệnh chứa bí mật kết nối.",
                "lines": [
                  {
                    "seconds": 425,
                    "command": "chown jenkins. /var/lib/jenkins/",
                    "explain": "Chuyển quyền sở hữu thư mục agent cho jenkins. Dấu chấm sau tên tài khoản có trong video.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 427,
                    "command": "cd /var/lib/jenkins/",
                    "explain": "Chuyển đến thư mục làm việc của agent.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 430,
                    "command": "su jenkins",
                    "explain": "Chuyển sang tài khoản jenkins.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 444,
                    "command": "ls -l",
                    "explain": "Kiểm tra quyền và thông tin tệp trong thư mục agent.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 460,
                    "command": "curl -sO http://JENKINS_HOST:8080/jnlpJars/agent.jar",
                    "explain": "Tải agent.jar từ máy Jenkins của lab và giữ tên tệp gốc. Chữ O trong tùy chọn là chữ hoa.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Video tải qua HTTP. Chỉ dùng tệp đã xác minh từ controller tin cậy."
                  },
                  {
                    "seconds": 521,
                    "command": "ls",
                    "explain": "Kiểm tra các tệp sau khi kết nối agent. Dòng khởi động agent chứa thông tin nhạy cảm nên đã lược bỏ.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 680,
                    "command": "cat /etc/hosts",
                    "explain": "Kiểm tra ánh xạ tên máy phục vụ kết nối tới GitLab.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Đọc pipeline tham chiếu và kiểm tra webhook",
            "check": "Một thay đổi thử nghiệm dẫn tới đúng job. Bước info cho biết tài khoản và đường dẫn workspace của agent.",
            "trouble": "Nếu job không nhận sự kiện, kiểm tra lịch sử gửi webhook và kết nối từ GitLab tới Jenkins.",
            "blocks": [
              {
                "label": "Trình soạn thảo · GitLab CI",
                "note": "Đây là pipeline Docker dùng để so sánh. Luồng Jenkins bên dưới triển khai JAR.",
                "lines": [
                  {
                    "seconds": 974,
                    "command": "docker build -t $DOCKER_IMAGE .",
                    "explain": "Tạo image từ thư mục dự án theo tệp .gitlab-ci.yml đang được xem.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 974,
                    "command": "docker push $DOCKER_IMAGE",
                    "explain": "Đẩy image lên registry từ giai đoạn build của pipeline GitLab.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 974,
                    "command": "docker pull $DOCKER_IMAGE",
                    "explain": "Tải image để chuẩn bị triển khai.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 974,
                    "command": "docker rm -f $DOCKER_CONTAINER",
                    "explain": "Xóa cưỡng bức container cũ. Kiểm tra biến tên container trước khi thao tác.",
                    "review": false,
                    "source": "editor",
                    "warning": "Xóa cưỡng bức container. Kiểm tra tên và dữ liệu lưu bên ngoài trước khi thao tác."
                  },
                  {
                    "seconds": 974,
                    "command": "docker run --name $DOCKER_CONTAINER -dp 8080:8080 $DOCKER_IMAGE",
                    "explain": "Chạy container nền với cổng 8080 của máy chủ ánh xạ vào cổng 8080 của container.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 974,
                    "command": "sleep 20",
                    "explain": "Đợi 20 giây trước khi lấy log.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 974,
                    "command": "docker logs $DOCKER_CONTAINER",
                    "explain": "Đọc nhật ký container trong bước showlog của GitLab CI.",
                    "review": false,
                    "source": "editor",
                    "warning": "Không chia sẻ nhật ký chưa che thông tin riêng."
                  }
                ]
              },
              {
                "label": "GitLab server",
                "note": "Đối chiếu tên miền Jenkins từ phía gửi webhook.",
                "lines": [
                  {
                    "seconds": 1087,
                    "command": "cat /etc/hosts",
                    "explain": "Kiểm tra ánh xạ tên máy trên gitlab-server khi cấu hình webhook.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Trình soạn thảo · Jenkinsfile",
                "note": "So sánh thông báo thử với bước kiểm tra tài khoản và workspace.",
                "lines": [
                  {
                    "seconds": 1291,
                    "command": "echo 'Hello World'",
                    "explain": "Ví dụ Groovy ban đầu trong trình soạn thảo trước khi chỉnh sửa stage info.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 1328,
                    "command": "whoami;pwd;ls -la",
                    "explain": "Trong bước info của Jenkinsfile, xem tài khoản thực thi, thư mục làm việc và tệp ẩn.",
                    "review": false,
                    "source": "editor"
                  }
                ]
              }
            ]
          },
          {
            "title": "Đối chiếu bước build và deploy",
            "check": "Đối chiếu JAR trong target với tệp ở máy đích. Kiểm tra ứng dụng trả lời và xem nhật ký nếu chưa sẵn sàng.",
            "trouble": "Nếu sao chép thất bại, kiểm tra tên JAR sau build, thư mục đích và quyền tối thiểu của agent.",
            "blocks": [
              {
                "label": "Trình soạn thảo · GitLab CI",
                "note": "Nhận diện lệnh cũ được dùng để đối chiếu.",
                "lines": [
                  {
                    "seconds": 1427,
                    "command": "mvn install -DskipTests=true",
                    "explain": "Xem lệnh build trong tệp .gitlab-ci.yml của dự án.",
                    "review": false,
                    "source": "editor",
                    "warning": "Bỏ qua kiểm thử nên build thành công chưa chứng minh ứng dụng hoạt động đúng."
                  }
                ]
              },
              {
                "label": "Trình soạn thảo · Jenkinsfile",
                "note": "clean dọn kết quả build cũ.",
                "lines": [
                  {
                    "seconds": 1576,
                    "command": "mvn clean install -DskipTests=true",
                    "explain": "Trong Jenkinsfile, dọn kết quả cũ rồi build Maven và bỏ qua kiểm thử.",
                    "review": false,
                    "source": "editor",
                    "warning": "Bỏ qua kiểm thử nên build thành công chưa chứng minh ứng dụng hoạt động đúng."
                  }
                ]
              },
              {
                "label": "Máy lab · shell",
                "note": "Xem đích triển khai và quyền được ủy quyền.",
                "lines": [
                  {
                    "seconds": 1656,
                    "command": "ls /datas/shoeshop/",
                    "explain": "Kiểm tra tệp JAR và nhật ký ứng dụng trên lab-server.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 1658,
                    "command": "visudo",
                    "explain": "Mở trình sửa cấu hình sudo. Lệnh đầy đủ hiện ở giây 1658,6. Chỉ nên cấp quyền tối thiểu cần thiết.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Thay đổi sudoers sai có thể làm mất quyền quản trị. Chỉ ủy quyền đúng thao tác cần thiết."
                  }
                ]
              },
              {
                "label": "Trình soạn thảo · Jenkinsfile",
                "note": "Đây là các đoạn rời. Đã bỏ thao tác dừng cưỡng bức. Kiểm tra tiến trình cũ trước khi chạy phiên bản mới.",
                "lines": [
                  {
                    "seconds": 1770,
                    "command": "sudo cp target/${processName} ${folderDeploy}",
                    "explain": "Sao chép tệp sau build vào thư mục triển khai do Jenkinsfile xác định.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 1770,
                    "command": "sudo chown -R ${appUser}. ${folderDeploy}",
                    "explain": "Đổi chủ sở hữu cho cây thư mục triển khai. Dấu chấm sau biến appUser có trên màn hình.",
                    "review": false,
                    "source": "editor",
                    "warning": "-R áp dụng cho toàn bộ cây thư mục. Kiểm tra đích và các biến trước khi thay đổi quyền."
                  },
                  {
                    "seconds": 1770,
                    "command": "sudo su ${appUser} -c \"cd ${folderDeploy}; java -jar ${processName} > nohup.out 2>&1 &\"",
                    "explain": "Chạy ứng dụng nền dưới tài khoản ứng dụng và ghi đầu ra vào nohup.out. Các biến thuộc ngữ cảnh script.",
                    "review": false,
                    "source": "editor",
                    "warning": "Đây là đoạn trong script. Kiểm tra tài khoản, thư mục đích và tiến trình đang chạy trước khi thay phiên bản."
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "ref": "30",
        "title": "Jenkins CI/CD (Continuous Delivery)",
        "text": "Bài tiếp tục từ agent/pipeline trước: giữ agent hoạt động bằng systemd rồi thêm bước xác nhận trước deploy. Tác giả dùng lựa chọn yes/no để quyết định có triển khai hay không.",
        "points": [
          "Xem lại kết nối lab server với Jenkins agent.",
          "Viết service Type=simple, chỉ định user/thư mục và câu lệnh chạy agent.",
          "daemon-reload, khởi động và kiểm tra service agent."
        ],
        "code": "// Stage minh họa chèn trong Jenkinsfile đã có build/test\nstage('Approve staging') {\n  steps {\n    timeout(time: 15, unit: 'MINUTES') {\n      input message: 'Triển khai artifact đã kiểm tra lên staging?',\n            submitter: 'release-managers'\n    }\n  }\n}\n// Thêm stage deploy dùng credentials giới hạn và smoke test riêng.",
        "exercise": "Dựng service cho Jenkins agent trong VM lab, kiểm tra sau restart. Thêm bước input với lựa chọn yes/no trước deploy và thử cả hai nhánh quyết định.",
        "verify": "Người không đúng quyền không duyệt được; job timeout rõ ràng; log không chứa credential.",
        "warning": "Không cho Jenkinsfile từ pull request không tin cậy truy cập credentials production.",
        "source": "https://www.jenkins.io/doc/book/pipeline/syntax/",
        "quiz": {
          "question": "Che secret khỏi log đã đủ bảo vệ trước script độc hại chưa?",
          "options": [
            "Đủ.",
            "Chưa; phải giới hạn job, branch và phạm vi truy cập credential.",
            "Chỉ cần đổi tên biến."
          ],
          "correct": 1,
          "explanation": "Masking là bảo vệ hiển thị; script chạy với credential vẫn có thể lạm dụng nó."
        },
        "id": 32,
        "chapter": 6,
        "timeline": [
          {
            "time": "3:19",
            "seconds": 199,
            "text": "Xem lại kết nối lab server với Jenkins agent."
          },
          {
            "time": "5:03",
            "seconds": 303,
            "text": "Viết service Type=simple, chỉ định user/thư mục và câu lệnh chạy agent."
          },
          {
            "time": "7:07",
            "seconds": 427,
            "text": "daemon-reload, khởi động và kiểm tra service agent."
          },
          {
            "time": "8:47",
            "seconds": 527,
            "text": "Chỉnh Jenkinsfile từ nhánh trước để dừng chờ xác nhận."
          },
          {
            "time": "10:34",
            "seconds": 634,
            "text": "input/choice cho deploy yes/no; thử pipeline dừng ở bước deploy."
          }
        ],
        "videoId": "zEnF_BWCk6U",
        "videoUrl": "https://www.youtube.com/watch?v=zEnF_BWCk6U",
        "captionLanguage": "vi",
        "duration": "14:33",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Giữ agent hoạt động và yêu cầu xác nhận triển khai",
        "labIntro": "Tiếp tục từ bài 29. Chuẩn bị node đã kết nối, workspace và pipeline thử nghiệm để kiểm tra hai lựa chọn phê duyệt.",
        "labRecap": {
          "question": "Từ chối triển khai thì điều gì cần giữ nguyên?",
          "answer": "Pipeline có thể đã build xong nhưng không được thay JAR hoặc khởi động lại ứng dụng ở máy đích."
        },
        "lab": [
          {
            "title": "Kiểm tra tài khoản Jenkins",
            "check": "Bạn thấy tệp của agent trong thư mục làm việc và đã trở lại phiên quản trị.",
            "trouble": "Nếu không thấy tệp, kiểm tra đúng máy agent và đường dẫn cấu hình của node.",
            "blocks": [
              {
                "label": "Máy lab · shell",
                "note": "Lệnh kết nối chứa bí mật được lược bỏ. Không để hai tiến trình cùng kết nối một node.",
                "lines": [
                  {
                    "seconds": 184,
                    "command": "cd /var/lib/jenkins/",
                    "explain": "Chuyển tới thư mục dữ liệu Jenkins trên máy lab-server.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 187,
                    "command": "su jenkins",
                    "explain": "Chuyển sang tài khoản jenkins.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 190,
                    "command": "ls",
                    "explain": "Xem các tệp hiện có trong thư mục Jenkins.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 252,
                    "command": "exit",
                    "explain": "Thoát phiên tài khoản jenkins.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Đưa agent vào systemd",
            "check": "Dịch vụ hoạt động và node trên controller vẫn online sau khi đóng phiên SSH.",
            "trouble": "Nếu service hoạt động nhưng node offline, đối chiếu URL controller, thông tin kết nối và quyền đọc agent.jar.",
            "blocks": [
              {
                "label": "Máy lab · quản trị",
                "note": "Đối chiếu tài khoản, thư mục và lệnh khởi chạy trong unit theo video. Sau khi lưu, nạp lại định nghĩa trước khi start.",
                "lines": [
                  {
                    "seconds": 269,
                    "command": "vi /etc/systemd/system/jenkins-agent.service",
                    "explain": "Mở tệp unit systemd cho Jenkins agent.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Không đưa bí mật agent vào kho mã hoặc log."
                  },
                  {
                    "seconds": 441,
                    "command": "systemctl daemon-reload",
                    "explain": "Yêu cầu systemd nạp lại các tệp unit.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 455,
                    "command": "systemctl start jenkins-agent",
                    "explain": "Khởi động dịch vụ Jenkins agent.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 458,
                    "command": "systemctl status jenkins-agent",
                    "explain": "Kiểm tra trạng thái dịch vụ agent trên máy lab-server.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Thử hai nhánh phê duyệt",
            "check": "Thử từ chối trước và kiểm tra tệp đang chạy không đổi. Khi chấp thuận, xác nhận đúng phiên bản đã lên máy lab.",
            "trouble": "Nếu nhánh từ chối vẫn deploy, kiểm tra phạm vi điều kiện trong Jenkinsfile và giá trị lựa chọn của người phê duyệt.",
            "blocks": [
              {
                "label": "Trình soạn thảo · Jenkinsfile",
                "note": "Đoạn trích chỉ minh họa build và triển khai. Xem video để đặt điều kiện phê duyệt trước khi thay JAR. Đã lược bỏ dòng dừng cưỡng bức.",
                "lines": [
                  {
                    "seconds": 540,
                    "command": "mvn clean install -DskipTests=true",
                    "explain": "Build dự án bằng Maven, bỏ qua bước chạy kiểm thử.",
                    "review": false,
                    "source": "editor",
                    "warning": "Bỏ qua kiểm thử nên build thành công chưa chứng minh ứng dụng hoạt động đúng."
                  },
                  {
                    "seconds": 540,
                    "command": "sudo cp target/${processName} ${folderDeploy}",
                    "explain": "Sao chép tệp sau build vào thư mục triển khai do Jenkinsfile xác định.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 540,
                    "command": "sudo chown -R ${appUser}. ${folderDeploy}",
                    "explain": "Đổi chủ sở hữu cho cây thư mục triển khai. Dấu chấm sau biến appUser có trên màn hình.",
                    "review": false,
                    "source": "editor",
                    "warning": "-R áp dụng cho toàn bộ cây thư mục. Kiểm tra đích và các biến trước khi thay đổi quyền."
                  },
                  {
                    "seconds": 540,
                    "command": "sudo su ${appUser} -c \"cd ${folderDeploy}; java -jar ${processName} > nohup.out 2>&1 &\"",
                    "explain": "Chạy ứng dụng nền dưới tài khoản ứng dụng và ghi đầu ra vào nohup.out. Các biến thuộc ngữ cảnh script.",
                    "review": false,
                    "source": "editor",
                    "warning": "Đây là đoạn trong script. Kiểm tra tài khoản, thư mục đích và tiến trình đang chạy trước khi thay phiên bản."
                  }
                ]
              },
              {
                "label": "Trình soạn thảo · nhánh từ chối",
                "note": "Thông báo này là dấu hiệu để đối chiếu với lịch sử stage.",
                "lines": [
                  {
                    "seconds": 730,
                    "command": "echo \"Do not confirm the deployment!\"",
                    "explain": "In thông báo trong Jenkinsfile khi không xác nhận triển khai.",
                    "review": false,
                    "source": "editor"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "ref": "31",
        "title": "Jenkins CI/CD Parameter",
        "text": "Bài dài xây dựng thao tác vận hành có tham số: chọn server/action, dùng Active Choices và Groovy, tách hàm điều khiển rồi bổ sung update/backup/rollback.",
        "points": [
          "Các loại parameter; chọn server và action start/stop/restart/update.",
          "Cài Active Choices và dùng các loại parameter phản ứng theo lựa chọn.",
          "Viết hàm start, lấy PID và báo lỗi nếu chạy không thành công; tiếp theo stop/restart."
        ],
        "code": "// Đoạn luyện tập parameter, không phải toàn bộ Jenkinsfile của bài\nparameters {\n  choice(name: 'server', choices: ['lab-server'], description: 'Máy lab')\n  choice(name: 'action', choices: ['start', 'stop', 'restart', 'update', 'rollback'], description: 'Thao tác')\n}\n// Bài còn có Active Choices, các hàm xử lý và danh sách backup.\n// Kiểm tra đầu vào/quyền trước khi gọi bất kỳ thao tác nào.",
        "exercise": "Lập bảng server/action và điều kiện thành công cho start, stop, restart, update, rollback. Trong repo lab, tách hàm theo từng thao tác; thử trên dữ liệu giả và xác nhận PID/phiên bản sau thao tác.",
        "verify": "Đúng server/action được chọn; có kiểm tra sau start/stop; rollback chỉ chọn backup tồn tại và xác minh được phiên bản phục hồi.",
        "warning": "Không dùng sh \"deploy ${params.INPUT}\" với chuỗi người dùng chưa kiểm tra; đó có thể trở thành command injection.",
        "source": "https://www.jenkins.io/doc/book/pipeline/jenkinsfile/#handling-parameters",
        "quiz": {
          "question": "Trọng tâm bài parameter này là gì?",
          "options": [
            "Chỉ nhập image tag.",
            "Chọn server/action và tổ chức thao tác vận hành, update/rollback.",
            "Chỉ tạo tài khoản GitLab."
          ],
          "correct": 1,
          "explanation": "Bài xây dựng thao tác có tham số và các hàm xử lý; Active Choices hỗ trợ các lựa chọn phụ thuộc nhau."
        },
        "id": 33,
        "chapter": 6,
        "timeline": [
          {
            "time": "4:17",
            "seconds": 257,
            "text": "Các loại parameter; chọn server và action start/stop/restart/update."
          },
          {
            "time": "6:24",
            "seconds": 384,
            "text": "Cài Active Choices và dùng các loại parameter phản ứng theo lựa chọn."
          },
          {
            "time": "11:39",
            "seconds": 699,
            "text": "Viết hàm start, lấy PID và báo lỗi nếu chạy không thành công; tiếp theo stop/restart."
          },
          {
            "time": "31:40",
            "seconds": 1900,
            "text": "Checkout nguồn theo lựa chọn, tổ chức bước upload/update ứng dụng."
          },
          {
            "time": "49:33",
            "seconds": 2973,
            "text": "Hiển thị danh sách bản rollback từ backup; phần cuối chạy thử phục hồi phiên bản."
          }
        ],
        "videoId": "gknkwA9u1d0",
        "videoUrl": "https://www.youtube.com/watch?v=gknkwA9u1d0",
        "captionLanguage": "en-US",
        "duration": "1:06:57",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Điều khiển triển khai và khôi phục bằng tham số",
        "labIntro": "Dùng máy lab có tài khoản shoeshop. Trong Jenkins, đối chiếu lựa chọn máy chủ, thao tác và phiên bản khôi phục trước khi mở các đoạn Groovy.",
        "labRecap": {
          "question": "Khi chọn rollback, vì sao phải kiểm tra cả máy đích và nội dung tệp ZIP?",
          "answer": "Hai máy có thể giữ các bản sao khác nhau. Chọn đúng tên tệp chưa đủ nếu bản sao thiếu JAR hoặc cấu trúc giải nén không đúng."
        },
        "lab": [
          {
            "title": "Đọc các nhánh của pipeline",
            "check": "Xác định được tham số nào chọn máy, thao tác nào cần phê duyệt và cách nhận biết ứng dụng đang chạy.",
            "trouble": "Nếu lựa chọn trên giao diện không khớp job, so sánh tên tham số và giá trị đầu vào với nhánh điều kiện Groovy.",
            "blocks": [
              {
                "label": "Jenkinsfile · pipeline cũ",
                "note": "Đối chiếu build, triển khai và nhánh từ chối. Thời gian chờ cố định chưa chứng minh dịch vụ sẵn sàng.",
                "lines": [
                  {
                    "seconds": 771,
                    "command": "mvn clean install -DskipTests=true",
                    "explain": "Build dự án bằng Maven, bỏ qua bước chạy kiểm thử.",
                    "review": false,
                    "source": "editor",
                    "warning": "Bỏ qua kiểm thử nên build thành công chưa chứng minh ứng dụng hoạt động đúng."
                  },
                  {
                    "seconds": 771,
                    "command": "sudo cp target/${processName} ${folderDeploy}",
                    "explain": "Sao chép tệp sau build vào thư mục triển khai do Jenkinsfile xác định.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 771,
                    "command": "sudo chown -R ${appUser}. ${folderDeploy}",
                    "explain": "Đổi chủ sở hữu cho cây thư mục triển khai. Dấu chấm sau biến appUser có trên màn hình.",
                    "review": false,
                    "source": "editor",
                    "warning": "-R áp dụng cho toàn bộ cây thư mục. Kiểm tra đích và các biến trước khi thay đổi quyền."
                  },
                  {
                    "seconds": 771,
                    "command": "sudo su ${appUser} -c \"cd ${folderDeploy}; java -jar ${processName} > nohup.out 2>&1 &\"",
                    "explain": "Chạy ứng dụng nền dưới tài khoản ứng dụng và ghi đầu ra vào nohup.out. Các biến thuộc ngữ cảnh script.",
                    "review": false,
                    "source": "editor",
                    "warning": "Đây là đoạn trong script. Kiểm tra tài khoản, thư mục đích và tiến trình đang chạy trước khi thay phiên bản."
                  },
                  {
                    "seconds": 771,
                    "command": "echo \"Do not confirm the deployment!\"",
                    "explain": "Trong Jenkinsfile, in thông báo khi không xác nhận triển khai.",
                    "review": false,
                    "source": "editor"
                  },
                  {
                    "seconds": 866,
                    "command": "sleep 5",
                    "explain": "Trong Jenkinsfile, chờ 5 giây sau bước khởi động ứng dụng.",
                    "review": false,
                    "source": "editor"
                  }
                ]
              },
              {
                "label": "Jenkinsfile · hàm điều khiển",
                "note": "Chú ý ký tự thoát trong chuỗi Groovy. Các dòng dừng cưỡng bức được lược bỏ.",
                "lines": [
                  {
                    "seconds": 2082,
                    "command": "ps -ef| grep ${processName}| grep -v grep| awk \\'{print \\$2}\\'",
                    "explain": "Lấy PID qua shell trong Groovy. Dấu gạch chéo ngược được giữ nguyên theo chuỗi trong script.",
                    "review": false,
                    "source": "editor",
                    "warning": "Lọc theo tên có thể khớp nhiều tiến trình. Xác minh từng kết quả trước khi thao tác."
                  },
                  {
                    "seconds": 2119,
                    "command": "sudo su ${appUser} -c 'cd ${folderDeploy}; java -jar ${processName} > nohup.out 2>&1 &'",
                    "explain": "Chạy tệp JAR dưới tài khoản ứng dụng và chuyển đầu ra vào nohup.out. Các biến do Jenkins nội suy, cần kiểm tra dấu nháy.",
                    "review": false,
                    "source": "editor",
                    "warning": "Đây là đoạn trong script. Kiểm tra tài khoản, thư mục đích và tiến trình đang chạy trước khi thay phiên bản."
                  }
                ]
              }
            ]
          },
          {
            "title": "Tách thư mục chạy và thư mục sao lưu",
            "check": "run chứa phiên bản đang dùng. backups chứa tệp thử để đối chiếu danh sách lựa chọn.",
            "trouble": "Nếu danh sách phiên bản trống, kiểm tra đường dẫn và quyền đọc của tài khoản Jenkins trên đúng máy đã chọn.",
            "blocks": [
              {
                "label": "Máy lab · tài khoản shoeshop",
                "note": "Xem thư mục hiện tại trước khi tạo run và backups. Giữ nguyên bản gốc đến khi có bản sao kiểm chứng được.",
                "lines": [
                  {
                    "seconds": 2387,
                    "command": "su shoeshop",
                    "explain": "Chuyển sang tài khoản chạy ứng dụng.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 2392,
                    "command": "cd /datas/shoeshop/",
                    "explain": "Chuyển đến thư mục dữ liệu ứng dụng.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 2394,
                    "command": "ls",
                    "explain": "Kiểm tra tệp JAR và nhật ký hiện có.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 2400,
                    "command": "mkdir run",
                    "explain": "Tạo thư mục chạy phiên bản ứng dụng đang hoạt động.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 2406,
                    "command": "mkdir backups",
                    "explain": "Tạo thư mục chứa các bản lưu.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 2416,
                    "command": "ls",
                    "explain": "Kiểm tra hai thư mục run và backups vừa tạo.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Máy lab · dữ liệu thử",
                "note": "Video có bước xóa dữ liệu cũ đã được lược bỏ. Tệp sample.txt chỉ dùng để thử danh sách.",
                "lines": [
                  {
                    "seconds": 2427,
                    "command": "ls",
                    "explain": "Kiểm tra lại thư mục sau khi xóa hai tệp cũ.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 2523,
                    "command": "ls run/",
                    "explain": "Kiểm tra tệp JAR và nhật ký bên trong thư mục chạy.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 2540,
                    "command": "ls backups/",
                    "explain": "Kiểm tra thư mục sao lưu trước khi thêm tệp mẫu.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 2546,
                    "command": "touch backups/sample.txt",
                    "explain": "Tạo tệp mẫu hoặc cập nhật thời điểm sửa đổi nếu tệp đã tồn tại.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 2570,
                    "command": "ls backups/",
                    "explain": "Xác nhận tệp sample.txt đã có trong thư mục sao lưu.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Kiểm tra công cụ và nội dung cần nén",
            "check": "Máy lab có công cụ nén và giải nén. Bạn xác định được JAR cần đưa vào bản sao.",
            "trouble": "Nếu công cụ không có trong phiên ứng dụng, kiểm tra lại trên chính máy agent đã chọn.",
            "blocks": [
              {
                "label": "Máy lab · quản trị",
                "note": "Kiểm tra trợ giúp trước khi cài gói còn thiếu.",
                "lines": [
                  {
                    "seconds": 3351,
                    "command": "exit",
                    "explain": "Thoát tài khoản shoeshop và về phiên quản trị.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 3355,
                    "command": "zip -h",
                    "explain": "Kiểm tra công cụ tạo tệp ZIP. Máy lab báo chưa cài zip.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 3367,
                    "command": "apt install zip",
                    "explain": "Cài công cụ zip theo gợi ý của hệ điều hành.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 3377,
                    "command": "unzip -h",
                    "explain": "Xem hướng dẫn dùng công cụ giải nén.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Máy lab · tài khoản shoeshop",
                "note": "Quay lại thư mục ứng dụng và kiểm tra nội dung run.",
                "lines": [
                  {
                    "seconds": 3566,
                    "command": "su shoeshop",
                    "explain": "Trở lại tài khoản ứng dụng để xem nội dung trước khi sao lưu.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 3572,
                    "command": "cd /datas/shoeshop/",
                    "explain": "Mở thư mục dự án trên máy lab.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 3573,
                    "command": "ls",
                    "explain": "Kiểm tra hai thư mục backups và run.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 3578,
                    "command": "ls run/",
                    "explain": "Xác nhận tệp JAR và nhật ký đang nằm trong run.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Đọc quy trình tạo và chọn bản khôi phục",
            "check": "So sánh tên các tệp ZIP sau hai lần sao lưu. Chỉ khôi phục thử trong thư mục cô lập và đối chiếu phiên bản trước khi thay ứng dụng.",
            "trouble": "Nếu tệp khôi phục thiếu dữ liệu, kiểm tra cấu trúc ZIP. Tùy chọn -j bỏ đường dẫn nên các tệp trùng tên cần được xử lý riêng.",
            "blocks": [
              {
                "label": "Jenkinsfile · backup và rollback",
                "note": "-r duyệt đệ quy. Đã bỏ dòng xóa toàn bộ thư mục triển khai. Đây là trích đoạn để đọc, không phải script khôi phục hoàn chỉnh.",
                "lines": [
                  {
                    "seconds": 3730,
                    "command": "sudo su ${appUser} -c \"cd ${folderMain};zip -jr ${folderBackup}/${zipFileName} ${folderDeploy}\"",
                    "explain": "Trong bước backup, nén cây thư mục triển khai và bỏ đường dẫn thư mục trong ZIP. Các biến do Jenkins nội suy.",
                    "review": false,
                    "source": "editor",
                    "warning": "Kiểm tra thư mục đích và quyền đọc dữ liệu. Không lưu bí mật trong gói chia sẻ."
                  },
                  {
                    "seconds": 3752,
                    "command": "sudo su ${appUser} -c \"cd ${folderBackup};unzip ${params.rollback_version} -d ${folderDeploy}\"",
                    "explain": "Giải nén bản sao được chọn vào thư mục triển khai trong giai đoạn rollback.",
                    "review": false,
                    "source": "editor",
                    "warning": "Chỉ cho phép chọn bản sao đã xác minh trên máy đích. Giải nén có thể ghi đè dữ liệu."
                  }
                ]
              },
              {
                "label": "Máy lab · tài khoản shoeshop",
                "note": "So sánh danh sách sau từng lần chạy job.",
                "lines": [
                  {
                    "seconds": 3840,
                    "command": "ls backups/",
                    "explain": "Kiểm tra các bản ZIP theo thời điểm đóng gói.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 3890,
                    "command": "ls backups/",
                    "explain": "Kiểm tra lại sau lần sao lưu tiếp theo. Danh sách tệp ZIP đã thay đổi.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "ref": "32",
        "title": "Ứng dụng khác của Jenkins",
        "text": "Ví dụ chính trong video là cung cấp công cụ xem log qua Jenkins, có lựa chọn server, số dòng và keyword để lọc nội dung.",
        "points": [
          "Tạo job cho dự án, cấu hình lịch sử build và tham số phục vụ xem log.",
          "Nhập số dòng và viết hàm lấy log theo số dòng.",
          "Chọn server và kiểu kiểm tra log khi chạy job."
        ],
        "code": "# Đọc file log lab; thay bằng file thật bạn có quyền đọc\ntail -n 50 <file-log-lab>\ngrep -F -- <tu-khoa> <file-log-lab>\n# Trong Jenkins: nhận server, kiểu xem log, số dòng hoặc keyword.\n# Validate tham số và quote đường dẫn/keyword khi viết pipeline.",
        "exercise": "Viết job xem log cho server lab: một chế độ lấy N dòng cuối, một chế độ lọc theo keyword. Dùng danh sách file cho phép thay vì cho nhập đường dẫn bất kỳ.",
        "verify": "Kết quả job hiển thị đúng log theo server và chế độ đã chọn; đầu vào không hợp lệ bị từ chối.",
        "warning": "Đây là bài tập kiểm tra định kỳ, không thay thế hệ thống monitoring có alerting và lịch sử đầy đủ.",
        "source": "https://www.jenkins.io/doc/book/pipeline/syntax/#triggers",
        "quiz": {
          "question": "Ví dụ ứng dụng khác của Jenkins trong video là gì?",
          "options": [
            "Job HTTP định kỳ.",
            "Xem log theo server, số dòng và keyword.",
            "Tạo image Ubuntu."
          ],
          "correct": 1,
          "explanation": "Tác giả dùng parameter và hàm để cung cấp giao diện đọc/lọc log qua Jenkins."
        },
        "id": 34,
        "chapter": 6,
        "timeline": [
          {
            "time": "2:26",
            "seconds": 146,
            "text": "Tạo job cho dự án, cấu hình lịch sử build và tham số phục vụ xem log."
          },
          {
            "time": "3:43",
            "seconds": 223,
            "text": "Nhập số dòng và viết hàm lấy log theo số dòng."
          },
          {
            "time": "5:03",
            "seconds": 303,
            "text": "Chọn server và kiểu kiểm tra log khi chạy job."
          },
          {
            "time": "6:33",
            "seconds": 393,
            "text": "Chạy pipeline để hiển thị log trong kết quả."
          },
          {
            "time": "7:47",
            "seconds": 467,
            "text": "Thêm keyword để lọc nội dung; nêu khả năng chỉ hiện các trường cần theo lựa chọn."
          }
        ],
        "videoId": "RaKjgLLeIP8",
        "videoUrl": "https://www.youtube.com/watch?v=RaKjgLLeIP8",
        "captionLanguage": "vi",
        "duration": "9:51",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Xem nhật ký ứng dụng qua Jenkins",
        "labIntro": "Dùng nhật ký thử nghiệm đã loại bỏ dữ liệu nhạy cảm. Chọn đúng máy và đối chiếu hai cách đọc log từ terminal và Jenkins.",
        "labRecap": {
          "question": "Khi nào dùng số dòng, khi nào dùng từ khóa?",
          "answer": "Số dòng giới hạn phần cuối nhật ký. Từ khóa tìm các dòng khớp trong tệp và có thể trả về sự kiện cũ."
        },
        "lab": [
          {
            "title": "Xác định tệp log trên máy đích",
            "check": "Bạn thấy nohup.out và nhận diện được các sự kiện gần nhất của đúng ứng dụng.",
            "trouble": "Nếu tệp chưa có, kiểm tra thư mục làm việc, quyền đọc và cách ứng dụng chuyển hướng đầu ra.",
            "blocks": [
              {
                "label": "Máy lab · thư mục Shoeshop",
                "note": "Đọc phần cuối tệp trước khi tham số hóa trên Jenkins.",
                "lines": [
                  {
                    "seconds": 196,
                    "command": "ls run/",
                    "explain": "Liệt kê tệp trong thư mục run của dự án shoeshop.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 293,
                    "command": "tail -n 1000 run/nohup.out",
                    "explain": "Đọc tối đa 1.000 dòng cuối của nhật ký ứng dụng. Dấu dọc ở cuối có thể là con trỏ.",
                    "review": true,
                    "source": "terminal",
                    "warning": "Không đưa nội dung log chứa bí mật lên trang công khai."
                  }
                ]
              }
            ]
          },
          {
            "title": "Đối chiếu tham số số dòng và từ khóa",
            "check": "Thử với số dòng nhỏ và một từ khóa mẫu. So sánh kết quả hiển thị với dữ liệu đã biết trong tệp thử.",
            "trouble": "Nếu không thấy kết quả, kiểm tra đúng máy, phân biệt chữ hoa và chữ thường và xác nhận log chưa được xoay vòng.",
            "blocks": [
              {
                "label": "Jenkinsfile · nội dung tham khảo",
                "note": "Hai đoạn script dưới đây nội suy tham số trực tiếp. Chỉ đọc để hiểu ví dụ.",
                "lines": [
                  {
                    "seconds": 295,
                    "command": "sudo su shoeshop -c \"cd /datas/shoeshop/run;tail -n ${params.line} nohup.out \"",
                    "explain": "Trong script Jenkins, đọc số dòng log do tham số line xác định. Cần kiểm tra dấu nháy và cú pháp nội suy Groovy.",
                    "review": true,
                    "source": "editor",
                    "warning": "Chỉ nhận số nguyên dương có giới hạn. Không đưa đầu vào tự do vào shell."
                  },
                  {
                    "seconds": 572,
                    "command": "sudo su shoeshop -c \"cd /datas/shoeshop/run;grep ${params.keyword} nohup.out \"",
                    "explain": "Lọc nhật ký theo từ khóa truyền từ tham số Jenkins. Kiểm tra giá trị đầu vào trước khi nội suy.",
                    "review": true,
                    "source": "editor",
                    "warning": "Không nội suy trực tiếp từ khóa do người dùng nhập vào shell. Hạn chế quyền xem log."
                  }
                ]
              }
            ]
          }
        ]
      }
    ],
    "id": 6
  },
  {
    "title": "Monitoring",
    "en": "Monitoring with Zabbix",
    "intro": "Hoàn thiện vòng phản hồi: biết khi nào hệ thống bất thường và có dữ liệu để điều tra. Phần này nối host, item, trigger và hành động thông báo thành một quy trình giám sát.",
    "goals": [
      "Chọn tín hiệu giám sát gắn với hành vi ứng dụng.",
      "Hiểu các thành phần Zabbix và luồng dữ liệu.",
      "Tạo item/trigger và kiểm tra cả phát hiện lẫn phục hồi."
    ],
    "lessons": [
      {
        "ref": "33",
        "title": "Monitoring là gì? Tại sao cần monitoring?",
        "text": "Tác giả giải thích giám sát chủ động thay vì chờ khách hàng phản ánh. Bài nêu lợi ích theo dõi tài nguyên, dịch vụ, database và lý do chọn Zabbix cho phần thực hành.",
        "points": [
          "Sự cố ảnh hưởng nhiều người dùng nên cần phát hiện sớm.",
          "Ví dụ cảnh báo RAM/disk/CPU/network theo thiết lập.",
          "Theo dõi database và truy vấn/kết nối để hỗ trợ tìm nguyên nhân chậm."
        ],
        "code": "# Trên máy có đường truy cập tới website lab\ncurl --fail --max-time 10 -o /dev/null -sS \\\n  -w 'status=%{http_code} time=%{time_total}s\n' http://127.0.0.1:8080/\ndf -h\nfree -h",
        "exercise": "Chọn ba tín hiệu: một kiểm tra HTTP, một tài nguyên hệ thống, một log lỗi. Nêu ngưỡng và hành động khi mỗi tín hiệu bất thường.",
        "verify": "Bạn biết cảnh báo nào liên quan tác động người dùng và nơi lấy bằng chứng để xác nhận.",
        "warning": "Mã HTTP 200 có thể chứa trang lỗi ứng dụng; với endpoint quan trọng hãy kiểm tra nội dung hoặc giao dịch phù hợp.",
        "source": "https://sre.google/sre-book/monitoring-distributed-systems/",
        "quiz": {
          "question": "CPU thấp có đủ kết luận website đang khỏe không?",
          "options": [
            "Có.",
            "Không, cần kiểm tra hành vi ứng dụng và các tín hiệu liên quan.",
            "Chỉ cần thêm RAM."
          ],
          "correct": 1,
          "explanation": "Website có thể không nghe cổng, trả lỗi hoặc mất kết nối database dù CPU rất thấp."
        },
        "id": 35,
        "chapter": 7,
        "timeline": [
          {
            "time": "0:36",
            "seconds": 36,
            "text": "Sự cố ảnh hưởng nhiều người dùng nên cần phát hiện sớm."
          },
          {
            "time": "1:13",
            "seconds": 73,
            "text": "Ví dụ cảnh báo RAM/disk/CPU/network theo thiết lập."
          },
          {
            "time": "1:51",
            "seconds": 111,
            "text": "Theo dõi database và truy vấn/kết nối để hỗ trợ tìm nguyên nhân chậm."
          },
          {
            "time": "2:33",
            "seconds": 153,
            "text": "Chọn Zabbix; có tích hợp kênh thông báo nhưng cần thời gian tìm hiểu và cấu hình phù hợp."
          }
        ],
        "videoId": "oVp_uX6IrLg",
        "videoUrl": "https://www.youtube.com/watch?v=oVp_uX6IrLg",
        "captionLanguage": "vi",
        "duration": "4:49",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video."
      },
      {
        "ref": "34",
        "title": "Cài đặt và thiết lập Zabbix chuyên nghiệp từng bước",
        "text": "Bài dựng Zabbix server, database/frontend rồi cài agent trên lab server. Tác giả cấu hình host và template, tạo tình huống tài nguyên bất thường để thấy cảnh báo và trạng thái phục hồi.",
        "points": [
          "Chọn phiên bản Zabbix trong bối cảnh lúc quay: video dùng nhánh 6.4, không phải chỉ dẫn chọn bản mới nhất hiện nay.",
          "Cài MariaDB, chuẩn bị database/user cho Zabbix.",
          "Cấu hình DB user/password, tiếp tục frontend và hostname."
        ],
        "code": "# Quan sát dịch vụ sau khi đã cài theo phiên bản/OS tương ứng\nsystemctl status zabbix-server --no-pager\n# Dùng tên service agent đã cài trong lab (agent hoặc agent2)\nsystemctl status <ten-service-agent> --no-pager\n# Kiểm tra Server, ServerActive, Hostname và dữ liệu trong giao diện.",
        "exercise": "Chọn phiên bản Zabbix và DB từ trang download chính thức. Cài lab theo cấu hình đó, tạo host agent và kiểm tra dữ liệu mới nhất.",
        "verify": "Frontend hoạt động; server/agent liên lạc đúng hướng; Latest data có giá trị và timestamp mới.",
        "warning": "Video dùng phiên bản 6.4 trong bối cảnh lúc quay. Khi cài mới, đối chiếu bản được hỗ trợ. Thử cảnh báo trong lab giới hạn, tránh làm đầy filesystem hệ thống.",
        "source": "https://www.zabbix.com/documentation/current/en/manual/installation",
        "quiz": {
          "question": "Host hiện trong giao diện đã chứng minh thu thập dữ liệu chưa?",
          "options": [
            "Có.",
            "Chưa; cần xem item, trạng thái và timestamp dữ liệu.",
            "Chỉ cần tên host đẹp."
          ],
          "correct": 1,
          "explanation": "Đối tượng cấu hình có thể tồn tại dù agent hoặc đường kết nối đang lỗi."
        },
        "id": 36,
        "chapter": 7,
        "timeline": [
          {
            "time": "3:22",
            "seconds": 202,
            "text": "Chọn phiên bản Zabbix trong bối cảnh lúc quay: video dùng nhánh 6.4, không phải chỉ dẫn chọn bản mới nhất hiện nay."
          },
          {
            "time": "6:53",
            "seconds": 413,
            "text": "Cài MariaDB, chuẩn bị database/user cho Zabbix."
          },
          {
            "time": "10:28",
            "seconds": 628,
            "text": "Cấu hình DB user/password, tiếp tục frontend và hostname."
          },
          {
            "time": "18:18",
            "seconds": 1098,
            "text": "Cấu hình Server/ServerActive và agent để liên lạc với Zabbix server."
          },
          {
            "time": "20:33",
            "seconds": 1233,
            "text": "Thêm host, kiểm tra dữ liệu và minh họa disk alert → resolved khi xử lý."
          }
        ],
        "videoId": "9GzK6rZE25E",
        "videoUrl": "https://www.youtube.com/watch?v=9GzK6rZE25E",
        "captionLanguage": "vi",
        "duration": "22:27",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Dựng Zabbix server và kết nối agent",
        "labIntro": "Chuẩn bị hai máy Ubuntu thử nghiệm và console dự phòng. Video dùng Zabbix 6.4, Ubuntu 20.04 và MariaDB 10.6. Thay USER và HOST theo môi trường của bạn.",
        "labRecap": {
          "question": "Agent đang chạy có chứng minh server đã nhận dữ liệu không?",
          "answer": "Cần kiểm tra thời điểm mẫu mới nhất trong Zabbix và đối chiếu với dữ liệu trên đúng máy. Trạng thái dịch vụ chỉ cho biết tiến trình đang hoạt động."
        },
        "lab": [
          {
            "title": "Chuẩn bị mạng và nhận diện hệ điều hành",
            "check": "Bạn đăng nhập đúng máy giám sát và xác định phiên bản Ubuntu trước khi chọn kho gói.",
            "trouble": "Nếu không kết nối lại được, kiểm tra tên máy và địa chỉ mới qua console.",
            "blocks": [
              {
                "label": "Máy ảo · Ubuntu",
                "note": "Đối chiếu tệp hostname và Netplan. Đảm bảo địa chỉ mới không trùng với máy khác.",
                "lines": [
                  {
                    "seconds": 120,
                    "command": "sudo -i",
                    "explain": "Mở phiên quản trị trên dev-server.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Bạn đang chuyển sang phiên quản trị. Kiểm tra tên máy trước khi chỉnh cấu hình."
                  },
                  {
                    "seconds": 121,
                    "command": "vi /etc/hostname",
                    "explain": "Chỉnh tên máy cho máy chủ giám sát.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 123,
                    "command": "vi /etc/netplan/00-installer-config.yaml",
                    "explain": "Mở cấu hình mạng Netplan của máy chủ.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 150,
                    "command": "netplan apply",
                    "explain": "Áp dụng cấu hình mạng mới. Kết nối từ xa có thể bị gián đoạn.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Cấu hình mạng mới có thể làm ngắt SSH."
                  },
                  {
                    "seconds": 161,
                    "command": "reboot",
                    "explain": "Khởi động lại máy sau khi đổi cấu hình.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Khởi động lại sẽ ngắt các phiên và dịch vụ đang chạy."
                  }
                ]
              },
              {
                "label": "PowerShell",
                "note": "Kết nối đến địa chỉ mới của máy Zabbix.",
                "lines": [
                  {
                    "seconds": 178,
                    "command": "ssh USER@HOST",
                    "explain": "Dùng PowerShell kết nối tới địa chỉ IP của máy giám sát trong lab.",
                    "review": false,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Máy Zabbix · shell",
                "note": "So sánh phiên bản hệ điều hành với tên gói DEB ở bước kế tiếp.",
                "lines": [
                  {
                    "seconds": 181,
                    "command": "sudo -i",
                    "explain": "Mở phiên quản trị trên zabbix-server.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Bạn đang chuyển sang phiên quản trị. Kiểm tra tên máy trước khi chỉnh cấu hình."
                  },
                  {
                    "seconds": 270,
                    "command": "cat /etc/os-release",
                    "explain": "Kiểm tra phiên bản Ubuntu trước khi chọn gói Zabbix.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Cài các thành phần máy chủ và MariaDB",
            "check": "MariaDB hoạt động và máy đã có các gói server, frontend, Apache, SQL và agent.",
            "trouble": "Nếu không tìm thấy gói, kiểm tra phiên bản Ubuntu, nguồn gói và kết quả cập nhật danh mục.",
            "blocks": [
              {
                "label": "Máy Zabbix · quản trị",
                "note": "Gói release khai báo kho phần mềm. Chọn đúng phiên bản tương thích với máy lab.",
                "lines": [
                  {
                    "seconds": 296,
                    "command": "wget https://repo.zabbix.com/zabbix/6.4/ubuntu/pool/main/z/zabbix-release/zabbix-release_6.4-1+ubuntu20.04_all.deb",
                    "explain": "Tải gói cấu hình kho Zabbix 6.4 cho Ubuntu 20.04. Địa chỉ được nối từ hai dòng màn hình.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 296,
                    "command": "ls",
                    "explain": "Kiểm tra tên tệp DEB vừa tải.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  },
                  {
                    "seconds": 309,
                    "command": "dpkg -i zabbix-release_6.4-1+ubuntu20.04_all.deb",
                    "explain": "Cài gói khai báo kho phần mềm Zabbix.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 330,
                    "command": "apt update -y",
                    "explain": "Cập nhật danh mục gói sau khi thêm kho.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 376,
                    "command": "apt install zabbix-server-mysql zabbix-frontend-php zabbix-apache-conf zabbix-sql-scripts zabbix-agent",
                    "explain": "Cài Zabbix server, giao diện PHP, cấu hình Apache, các script SQL và agent.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 420,
                    "command": "apt install software-properties-common -y",
                    "explain": "Cài công cụ hỗ trợ quản lý kho phần mềm.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Máy Zabbix · MariaDB",
                "note": "Video có bước thiết lập kho MariaDB qua script tải về đã lược bỏ. Xác nhận kho tin cậy và phiên bản tương thích trước khi cài.",
                "lines": [
                  {
                    "seconds": 450,
                    "command": "apt update -y",
                    "explain": "Cập nhật danh mục gói sau khi thêm kho MariaDB.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 480,
                    "command": "apt install -y mariadb-server-10.6 mariadb-client-10.6 mariadb-common",
                    "explain": "Cài máy chủ, client và gói dùng chung MariaDB.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 495,
                    "command": "systemctl start mariadb",
                    "explain": "Khởi động dịch vụ MariaDB.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 499,
                    "command": "systemctl status mariadb",
                    "explain": "Kiểm tra trạng thái dịch vụ.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Tạo cơ sở dữ liệu và nhập cấu trúc Zabbix",
            "check": "Lần nhập SQL hoàn tất không có lỗi. Đối chiếu lại giá trị tham số toàn cục với trạng thái ban đầu.",
            "trouble": "Nếu bị từ chối, kiểm tra tài khoản cục bộ, mật khẩu và phạm vi quyền. Không nhập lại SQL trên cơ sở dữ liệu đang có dữ liệu thật.",
            "blocks": [
              {
                "label": "Máy Zabbix · shell",
                "note": "Mở trình khách quản trị trên máy database.",
                "lines": [
                  {
                    "seconds": 516,
                    "command": "mysql -u root",
                    "explain": "Mở phiên quản trị MariaDB.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "MariaDB · SQL",
                "note": "Tạo tài khoản zabbix cục bộ với mật khẩu riêng trước khi cấp quyền. Dòng chứa bí mật được lược bỏ.",
                "lines": [
                  {
                    "seconds": 547,
                    "command": "create database zabbix character set utf8mb4 collate utf8mb4_bin;",
                    "explain": "Trong MariaDB, tạo cơ sở dữ liệu zabbix với bộ ký tự và quy tắc so sánh như video.",
                    "review": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 556,
                    "command": "grant all privileges on zabbix.* to zabbix@localhost;",
                    "explain": "Cấp quyền trên cơ sở dữ liệu zabbix cho tài khoản cục bộ đã tạo. Dòng tạo tài khoản có thông tin nhạy cảm nên đã lược bỏ.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Chỉ cấp quyền cho đúng cơ sở dữ liệu và đúng tài khoản lab."
                  },
                  {
                    "seconds": 556,
                    "command": "set global log_bin_trust_function_creators = 1;",
                    "explain": "Tạm thay đổi cấu hình toàn cục để chuẩn bị nhập dữ liệu Zabbix.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Thiết lập ảnh hưởng toàn máy chủ database. Ghi nhận giá trị ban đầu và khôi phục ngay cả khi nhập lỗi."
                  },
                  {
                    "seconds": 558,
                    "command": "exit",
                    "explain": "Thoát trình dòng lệnh MariaDB.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Máy Zabbix · shell",
                "note": "zcat giải nén và chuyển SQL cho trình khách. Nhập mật khẩu riêng khi được hỏi.",
                "lines": [
                  {
                    "seconds": 580,
                    "command": "zcat /usr/share/zabbix-sql-scripts/mysql/server.sql.gz | mysql --default-character-set=utf8mb4 -uzabbix -p zabbix",
                    "explain": "Giải nén và nhập SQL vào cơ sở dữ liệu zabbix. Tham số -p yêu cầu nhập mật khẩu riêng.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Chỉ nhập vào cơ sở dữ liệu lab mới, không chứa dữ liệu cần giữ."
                  },
                  {
                    "seconds": 593,
                    "command": "mysql -u root",
                    "explain": "Trở lại phiên quản trị MariaDB sau khi nhập dữ liệu.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "MariaDB · SQL",
                "note": "Trong video giá trị được đưa về 0. Đối chiếu trạng thái ban đầu của máy bạn trước khi thay đổi.",
                "lines": [
                  {
                    "seconds": 613,
                    "command": "set global log_bin_trust_function_creators = 0;",
                    "explain": "Đặt lại tham số toàn cục sau khi nhập dữ liệu.",
                    "review": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 613,
                    "command": "exit",
                    "explain": "Thoát MariaDB để cấu hình Zabbix server.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Kết nối server với giao diện web",
            "check": "Truy cập được frontend qua tên máy đã cấu hình và hoàn tất kết nối cơ sở dữ liệu.",
            "trouble": "Nếu web mở nhưng server chưa hoạt động, kiểm tra cấu hình kết nối database và nhật ký từng dịch vụ.",
            "blocks": [
              {
                "label": "Máy Zabbix · quản trị",
                "note": "Đối chiếu cấu hình database trong video. Không đưa mật khẩu vào tài liệu chia sẻ.",
                "lines": [
                  {
                    "seconds": 618,
                    "command": "vi /etc/zabbix/zabbix_server.conf",
                    "explain": "Mở cấu hình Zabbix server. Dữ liệu kết nối nhạy cảm không được trích xuất.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 691,
                    "command": "systemctl restart zabbix-server zabbix-agent apache2",
                    "explain": "Khởi động lại các dịch vụ Zabbix và Apache.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Kiểm tra cấu hình trước khi khởi động lại. Dịch vụ có thể gián đoạn."
                  },
                  {
                    "seconds": 704,
                    "command": "systemctl enable zabbix-server zabbix-agent apache2",
                    "explain": "Thiết lập tự khởi động các dịch vụ cùng hệ thống.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Máy được giám sát",
                "note": "Xác nhận tên máy Zabbix trỏ tới đúng địa chỉ.",
                "lines": [
                  {
                    "seconds": 736,
                    "command": "vi /etc/hosts",
                    "explain": "Chỉnh ánh xạ tên máy trên lab-server.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  }
                ]
              },
              {
                "label": "Máy Zabbix · Apache",
                "note": "Kiểm tra ánh xạ tên máy, cổng và cấu hình site trước khi truy cập giao diện.",
                "lines": [
                  {
                    "seconds": 760,
                    "command": "vi /etc/hosts",
                    "explain": "Chỉnh ánh xạ tên máy trên máy chủ Zabbix.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 760,
                    "command": "netstat -tlpun",
                    "explain": "Kiểm tra cổng TCP và UDP đang lắng nghe cùng tiến trình liên quan trên zabbix-server.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 886,
                    "command": "vi /etc/apache2/sites-available/000-default.conf",
                    "explain": "Chỉnh cấu hình trang mặc định của Apache để phục vụ giao diện Zabbix.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 892,
                    "command": "systemctl restart apache2",
                    "explain": "Khởi động lại Apache sau khi sửa cấu hình.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Kiểm tra cấu hình trước khi khởi động lại. Dịch vụ có thể gián đoạn."
                  },
                  {
                    "seconds": 982,
                    "command": "netstat -tlpun",
                    "explain": "Kiểm tra lại các cổng đang lắng nghe sau khi cấu hình web.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  }
                ]
              }
            ]
          },
          {
            "title": "Cài agent trên máy được giám sát",
            "check": "Sau khi khai báo host và gắn template trong Zabbix, kiểm tra thời điểm dữ liệu mới nhất và đối chiếu dung lượng phân vùng gốc.",
            "trouble": "Nếu thiếu dữ liệu, kiểm tra tên host, địa chỉ server được phép kết nối và template trên giao diện.",
            "blocks": [
              {
                "label": "Máy lab · agent",
                "note": "Chuyển sang máy cần giám sát. Kiểm tra lại hệ điều hành riêng của máy này trước khi chọn gói.",
                "lines": [
                  {
                    "seconds": 1010,
                    "command": "mkdir /tools/zabbix",
                    "explain": "Tạo thư mục chứa gói cài Zabbix trên lab-server.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 1010,
                    "command": "cd /tools/zabbix/",
                    "explain": "Chuyển sang thư mục vừa tạo.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 1036,
                    "command": "wget https://repo.zabbix.com/zabbix/6.4/ubuntu/pool/main/z/zabbix-release/zabbix-release_6.4-1+ubuntu20.04_all.deb",
                    "explain": "Tải gói khai báo kho Zabbix cho máy được giám sát.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 1040,
                    "command": "dpkg -i zabbix-release_6.4-1+ubuntu20.04_all.deb",
                    "explain": "Cài gói cấu hình kho trên lab-server. Terminal báo chuyển từ gói cho Ubuntu 22.04 sang 20.04, cần kiểm tra đúng phiên bản.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Video xuất hiện thay đổi gói giữa hai bản Ubuntu. Không hạ phiên bản theo video nếu máy bạn không tương ứng."
                  },
                  {
                    "seconds": 1043,
                    "command": "apt update",
                    "explain": "Nạp lại danh mục gói trên máy được giám sát.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 1061,
                    "command": "apt install zabbix-agent -y",
                    "explain": "Cài Zabbix agent trên máy lab-server.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 1089,
                    "command": "vi /etc/zabbix/zabbix_agentd.conf",
                    "explain": "Mở cấu hình của agent trên máy được giám sát.",
                    "review": false,
                    "copy": false,
                    "source": "terminal"
                  },
                  {
                    "seconds": 1156,
                    "command": "systemctl restart zabbix-agent",
                    "explain": "Khởi động lại agent để nạp cấu hình.",
                    "review": false,
                    "source": "terminal",
                    "warning": "Kiểm tra cấu hình trước khi khởi động lại. Dịch vụ có thể gián đoạn."
                  }
                ]
              },
              {
                "label": "Máy lab · kiểm tra",
                "note": "Đối chiếu đơn vị và thời điểm lấy mẫu khi so sánh với giao diện Zabbix.",
                "lines": [
                  {
                    "seconds": 1251,
                    "command": "df -h /",
                    "explain": "Kiểm tra dung lượng phân vùng gốc để so với số liệu trong Zabbix.",
                    "review": false,
                    "copy": true,
                    "source": "terminal"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "ref": "35",
        "title": "Sử dụng Item và Trigger trong Zabbix",
        "text": "Ví dụ giám sát service backend ở cổng 8080. Item thu giá trị kiểm tra cổng; trigger đánh giá kết quả để tạo vấn đề. Tác giả stop/start ứng dụng qua Jenkins để kiểm tra cả phát hiện và phục hồi.",
        "points": [
          "Tạo item trên lab host, loại Zabbix agent.",
          "Chọn key net.tcp.listen[8080], kết quả số 0/1 và chu kỳ cập nhật.",
          "Giải thích vì sao không nên báo động chỉ vì một lần gián đoạn rất ngắn."
        ],
        "code": "# Key item được diễn giải trong bài\nnet.tcp.listen[8080]\n# Kiểu numeric: 1 là có cổng listen, 0 là không.\n# Tạo trigger theo kết quả bằng 0 qua expression builder.\n# Test: stop ứng dụng -> 0/PROBLEM; start -> 1/RESOLVED.",
        "exercise": "Trong lab, tạo item kiểm tra 8080 và trigger kết quả 0. Dừng/chạy lại ứng dụng qua Jenkins để kiểm tra giá trị và trạng thái phục hồi như bài giảng.",
        "verify": "Item chuyển giữa 1 và 0 theo cổng đang nghe; trigger tạo vấn đề và phục hồi sau start. Đây chưa phải bài kiểm tra đầy đủ HTTP/database.",
        "warning": "Không thử bằng cách làm đầy filesystem hệ thống. Không tự gửi cảnh báo tới người khác khi chưa được đồng ý.",
        "source": "https://www.zabbix.com/documentation/current/en/manual/config/triggers",
        "quiz": {
          "question": "Item có dữ liệu nhưng không nhận thông báo thì cần xem gì?",
          "options": [
            "Chỉ cài lại agent.",
            "Trigger/event, action, quyền user, media và lịch gửi.",
            "Xóa toàn bộ lịch sử."
          ],
          "correct": 1,
          "explanation": "Thông báo phụ thuộc chuỗi cấu hình sau thu thập; cần xác định chính xác khâu nào chưa hoạt động."
        },
        "id": 37,
        "chapter": 7,
        "timeline": [
          {
            "time": "1:36",
            "seconds": 96,
            "text": "Tạo item trên lab host, loại Zabbix agent."
          },
          {
            "time": "2:28",
            "seconds": 148,
            "text": "Chọn key net.tcp.listen[8080], kết quả số 0/1 và chu kỳ cập nhật."
          },
          {
            "time": "3:41",
            "seconds": 221,
            "text": "Giải thích vì sao không nên báo động chỉ vì một lần gián đoạn rất ngắn."
          },
          {
            "time": "4:22",
            "seconds": 262,
            "text": "Dừng ứng dụng bằng Jenkins, test item từ 1 về 0."
          },
          {
            "time": "4:47",
            "seconds": 287,
            "text": "Tạo trigger kết quả bằng 0, mức High; start lại để xem resolved."
          }
        ],
        "videoId": "chGRy6AzFp4",
        "videoUrl": "https://www.youtube.com/watch?v=chGRy6AzFp4",
        "captionLanguage": "en-US",
        "duration": "6:39",
        "evidence": "Đối chiếu phụ đề tự động; thuật ngữ được chuẩn hóa khi rõ nghĩa. Mốc xem lại giúp kiểm tra trực tiếp lời giảng và thao tác trên video.",
        "labTitle": "Theo dõi cổng 8080 của ứng dụng bằng Zabbix",
        "labIntro": "Dùng Jenkins để dừng và khởi động lại ứng dụng thử nghiệm. Zabbix kiểm tra cổng 8080 của ứng dụng trên máy được giám sát.",
        "labRecap": {
          "question": "Giá trị 1 của item có chứng minh ứng dụng hoạt động đúng không?",
          "answer": "Giá trị 1 chỉ xác nhận cổng đang lắng nghe. Muốn đánh giá chức năng, cần kiểm tra cả phản hồi của ứng dụng."
        },
        "lab": [
          {
            "title": "Tạo item với khóa TCP listening",
            "check": "Khi ứng dụng lắng nghe trên cổng 8080, item trả về 1.",
            "trouble": "Nếu không có dữ liệu, kiểm tra agent và số cổng đã nhập.",
            "blocks": [
              {
                "label": "Zabbix",
                "at": 96,
                "note": "Chọn đúng host thử nghiệm trong Zabbix. Tạo item loại Zabbix agent để thu thập trạng thái cổng ứng dụng.",
                "lines": []
              },
              {
                "label": "Zabbix",
                "at": 148,
                "note": "Đặt key net.tcp.listen[8080], chọn kiểu số và ghi lại chu kỳ cập nhật để biết khi nào cần kiểm tra mẫu tiếp theo.",
                "lines": []
              }
            ]
          },
          {
            "title": "Mô phỏng sự cố chỉ trong lab",
            "check": "Sau khi dừng ứng dụng bằng Jenkins trong lab, giá trị item chuyển sang 0.",
            "trouble": "Không thử trên production. Nếu giá trị không đổi, xem chu kỳ cập nhật.",
            "blocks": [
              {
                "label": "Zabbix",
                "at": 221,
                "note": "So sánh chu kỳ lấy mẫu với thời gian gián đoạn có thể chấp nhận khi triển khai.",
                "lines": []
              },
              {
                "label": "Jenkins · máy lab",
                "at": 262,
                "note": "Dùng job Jenkins của môi trường lab để dừng riêng ứng dụng backend. Kiểm tra lại item sau chu kỳ lấy mẫu.",
                "lines": []
              }
            ]
          },
          {
            "title": "Trigger và khôi phục",
            "check": "Problems hiển thị cảnh báo, rồi chuyển sang Resolved khi ứng dụng chạy lại và item trở về 1.",
            "trouble": "Nếu không có cảnh báo, kiểm tra biểu thức trigger và mức nghiêm trọng.",
            "blocks": [
              {
                "label": "Zabbix",
                "at": 287,
                "note": "Tạo trigger cho trường hợp giá trị bằng 0 và chọn mức High như video. Xem sự cố trong Problems, sau đó khởi động lại ứng dụng và theo dõi trạng thái phục hồi.",
                "lines": []
              }
            ]
          }
        ]
      }
    ],
    "id": 7
  }
];
const LESSONS=CHAPTERS.flatMap(c=>c.lessons);
