// Compact proofs written for the practice archive. The exam text remains in the scans.
export const proofs = {
  '2017.1': {
    idea: 'Xác định miền của số hạng thứ hai, rồi dùng giới hạn trên và giới hạn dưới.',
    tex: String.raw`Điều kiện để $u_2$ xác định là $\tfrac52a+\tfrac14\ge 0$, tức $a\ge -1/10$. Khi đó $u_2\ge 1/2$ và các số hạng tiếp theo đều xác định, đều ít nhất bằng $1/2$.

    Đặt $M=\max\{4,u_2\}$. Với $c_n=2+1/(n+1)$, ta có $M^2-M\ge  c_nM$, nên $\tfrac12+\sqrt{c_nM+1/4}\le  M$. Do biểu thức dưới căn tăng theo $u_n$, quy nạp cho $u_n\le  M$ với $n\ge 2$.

    Bây giờ đặt $L=\liminf u_n$ và $U=\limsup u_n$. Vì $(c_n-2)u_n\to0$ và hàm căn tăng liên tục, cả $L$ lẫn $U$ đều thỏa $t=\tfrac12+\sqrt{2t+1/4}$. Bình phương cho $t(t-3)=0$. Do $L,U\ge 1/2$, cả hai bằng $3$. Vậy mọi $a\ge -1/10$ đều cho giới hạn $3$, kể cả $a=5$.`
  },
  '2018.1': {
    idea: 'Hàm lặp co quanh điểm bất động 1, nên sai số đổi dấu và giảm dần.',
    tex: String.raw`Đặt $F(x)=\sqrt{x+8}-\sqrt{x+3}$ với $x\ge0$. Ta có $F(x)>0$, $F(1)=1$ và $-1/(2\sqrt3)<F'(x)<0$. Định lý giá trị trung bình cho $|x_{n+1}-1|\le|x_n-1|/(2\sqrt3)$. Suy ra $x_n\to1$.

    Vì $F$ giảm, các hiệu $x_n-1$ đổi dấu ở mỗi bước và giảm về trị tuyệt đối. Hiệu đầu tiên là $x_1-1=1$. Do đó mọi tổng riêng $\sum_{k=1}^n(x_k-1)$ đều nằm giữa $0$ và $1$: ghép từng số hạng dương với số hạng âm theo sau để có cận dưới, và ghép từ số hạng thứ hai để có cận trên. Cộng $n$ vào hai cận cho kết quả.`
  },
  '2019.1': {
    idea: 'Lấy cùng một mức giá trị ở hai phía của một điểm cực đại cô lập.',
    tex: String.raw`Vì $f(0)>0$ và $f(x)\to0$ ở cả hai đầu, ta chọn $R>0$ sao cho $f(x)<f(0)$ nếu $|x|>R$. Giá trị lớn nhất của $f$ trên $[-R,R]$ cũng là giá trị lớn nhất trên $\mathbb R$, gọi là $M=f(c)$.

    Nếu có các điểm đạt $M$ khác $c$ tiến đến $c$, dùng chính các điểm đó và $c$ làm hai đầu mút, sắp theo thứ tự tăng. Nếu $c$ cô lập trong tập điểm đạt $M$, chọn $\varepsilon_n\downarrow0$ đủ nhỏ để $f(c-\varepsilon_n)$ và $f(c+\varepsilon_n)$ đều bé hơn $M$. Một mức nằm giữa giá trị lớn hơn của hai đầu mút và $M$ được đạt ở cả hai nửa đoạn nhờ định lý giá trị trung gian. Hai điểm tìm được cùng tiến đến $c$.`
  },
  '2020.1': {
    idea: 'Hiệu hai căn liên tiếp có giới hạn, nên trung bình các hiệu cũng có giới hạn đó.',
    tex: String.raw`Ta có $x_1=1$ và $x_{n+1}\ge  x_n+3\sqrt{x_n}\ge (\sqrt{x_n}+1)^2$ vì $\sqrt{x_n}\ge 1$. Suy ra $\sqrt{x_n}\ge  n$, do đó $n/x_n\to0$.

    Chia hệ thức truy hồi cho $x_n$, ta được $x_{n+1}/x_n=1+3/\sqrt{x_n}+n/x_n^{3/2}\to1$. Vì thế
    \[
      \sqrt{x_{n+1}}-\sqrt{x_n}
      =\frac{3+n/x_n}{\sqrt{x_{n+1}/x_n}+1}\longrightarrow\frac32.
    \]
    Lấy trung bình các hiệu liên tiếp cho $\sqrt{x_n}/n\to3/2$. Vậy $n^2/x_n\to4/9$.`
  },
  '2020.2': {
    idea: 'Biến tổng trị tuyệt đối trên vòng tròn thành tích vô hướng với một vectơ chỉ gồm 0 và ±2.',
    tex: String.raw`Với $m$ số $a_i$ được đánh chỉ số theo vòng tròn, chọn $s_i\in \{-1,1\}$ sao cho $|a_i-a_{i+1}|=s_i(a_i-a_{i+1})$. Khi đó
    \[
      \sum_{i=1}^{m}|a_i-a_{i+1}|=\sum_{i=1}^{m}(s_i-s_{i-1})a_i.
    \]
    Số lần đổi dấu của dãy $s_i$ quanh vòng tròn là chẵn. Nếu $m$ lẻ thì nhiều nhất có $m-1$ lần, nên $\sum_i(s_i-s_{i-1})^2\le 4(m-1)$. Cauchy–Schwarz và $\sum a_i^2=1$ cho chặn trên $2\sqrt{m-1}$.

    Để đạt chặn, lấy dãy $s_i$ xen kẽ dấu theo thứ tự $1,\ldots,m$, và đặt $a_i=(s_i-s_{i-1})/(2\sqrt{m-1})$. Khi đó $\sum_i a_i^2=1$ và tổng trị tuyệt đối ít nhất bằng $\sum_i s_i(a_i-a_{i+1})=2\sqrt{m-1}$. Thay $m=3$ và $m=2019$ lần lượt cho $2\sqrt2$ và $2\sqrt{2018}$.`
  },
  '2021.6': {
    idea: 'Đếm cặp hộp chung màu, rồi dựng cấu hình bằng cách gán một màu cho mỗi bộ ba hộp.',
    tex: String.raw`\textbf{a)} Chèn bốn vạch ngăn giữa hoặc ở hai đầu dãy 30 viên bi. Số cách là $\binom{34}{4}$.

    \textbf{b)} Nếu dùng $m$ màu, gọi $t_i$ là số hộp có màu $i$. Vì mỗi màu xuất hiện nhiều nhất một lần trong một hộp, $\sum_i t_i=30$. Một cặp hộp có nhiều nhất ba màu chung nên $\sum_i\binom{t_i}{2}\le 3\binom52=30$. Mặt khác, với mọi số nguyên $t\ge 0$,
    \[
      \binom{t}{2}-(2t-3)=\frac{(t-2)(t-3)}2\ge0.
    \]
    Suy ra $30\ge 60-3m$, tức $m\ge 10$.

    \textbf{c)} Dùng mỗi bộ ba hộp làm tên một màu. Cho một viên bi màu đó vào từng hộp của bộ ba. Có $\binom53=10$ màu và $30$ viên. Hai hộp cố định cùng thuộc đúng ba bộ ba, nên chỉ chung ba màu. Trong mỗi hộp, các màu đôi một khác nhau.`
  },
  '2025.1': {
    idea: 'Viết đạo hàm dưới dạng bình phương, rồi nhận ra dãy là phép lặp hàm ngược trên (0, 1).',
    tex: String.raw`\textbf{a)} Với $x\ge 0$, ta có $P'(x)=\tfrac34+(4x+1)(x-\tfrac12)^2>0$. Vì $P(0)=0$ và $P(x)\to+\infty$ khi $x\to+\infty$, phương trình $P(x)=a$ có đúng một nghiệm dương với mỗi $a>0$.

    \textbf{b)} Hàm $P$ đưa $[0,1]$ lên chính $[0,1]$. Do $P(x)-x=x^3(x-1)<0$ với $0<x<1$, từ $P(a_{n+1})=a_n$ suy ra $0<a_n<a_{n+1}<1$. Giới hạn $L$ thỏa $P(L)=L$ và $L\ge 1/3$. Vì $L^3(L-1)=0$, suy ra $L=1$.`
  },
  '2026.1': {
    idea: 'Chuẩn hóa x theo 2 để tất cả các phương trình có chung một nghiệm sau phép đổi biến.',
    tex: String.raw`Đặt $t=(x/2)^n$ với $x>0$. Phương trình tương đương $8t^3-6t-1=0$. Vế trái giảm trên $(0,1/2)$, tăng trên $(1/2,+\infty)$ và trái dấu tại $t=1/2$ và $t=1$. Do đó có đúng một nghiệm dương $t_0\in (1/2,1)$, độc lập với $n$. Suy ra $a_n=2t_0^{1/n}$.

    Viết $\lambda=-\log t_0>0$. Bất đẳng thức $1-e^{-u}\le  u$ cho $u\ge 0$ kéo theo
    \[
      0<b_n=\frac{2(1-e^{-\lambda/n})}{n}\le \frac{2\lambda}{n^2}.
    \]
    Vì $\sum_{n\ge 1}1/n^2$ hội tụ, các tổng riêng $c_n$ tăng và bị chặn. Vậy $c_n$ có giới hạn hữu hạn.`
  },
  '2026.2': {
    idea: 'Dùng phương trình elip để biến hiệu hai bình phương khoảng cách thành tổng bình phương.',
    tex: String.raw`Khai triển $AC^2=(x-2)^2+(y-16/\sqrt3)^2+64$ rồi dùng $x^2+3y^2=17$ để hoàn thành bình phương. Trên elip ta có
    \[
      AC^2-113=2(x-1)^2+4\left(y-\frac4{\sqrt3}\right)^2.
    \]
    Hai bình phương cùng triệt tiêu tại $C=(1,4/\sqrt3,0)$, và điểm này thỏa phương trình elip. Vậy đây là điểm duy nhất cho khoảng cách nhỏ nhất $\sqrt{113}$ theo đơn vị tọa độ.`
  },
  '2026.3': {
    idea: 'Nếu c chia hết tích ab thì c cũng chia hết tích của hai độ lệch so với c.',
    tex: String.raw`Đặt $N=n^2$, $a=N+i$, $b=N+j$. Giả sử có ước thứ ba $c=N+k$. Các chỉ số thuộc $\{1,\ldots,n+2\}$ và $i,j,k$ khác nhau. Khi đó $c\mid (i-k)(j-k)$, nên $|(i-k)(j-k)|\ge  c$.

    Nếu $2\le  k\le  n+1$, mỗi độ lệch có trị tuyệt đối không quá $n$, nên tích không quá $N<c$. Nếu $k=n+2$, hai độ lệch khác nhau và tích không quá $n(n+1)<c$.

    Nếu $k=1$ thì $0<(i-1)(j-1)\le  n(n+1)<2(N+1)$, nên tích phải bằng $N+1$. Nếu cả hai thừa số không quá $n$, tích không quá $n(n-1)$. Do đó một thừa số bằng $n+1$, nhưng $N+1\equiv 2\pmod{n+1}$ và $n\ge 2$, vô lý. Chỉ còn hai ước $a,b$.`
  },
  '2026.4': {
    idea: 'Thao tác thứ hai bằng ba lần dịch rồi cộng bộ ban đầu. Các chỉ số được cộng luôn cách nhau ít nhất ba.',
    tex: String.raw`Gọi $T(x,y,z)=(y,z,x+z)$ và $v=(1,1,1)$. Thao tác thứ hai đúng bằng $T^3(x,y,z)+v$. Bởi tính tuyến tính, mọi bộ đạt được là tổng của các $T^jv$ có chỉ số không âm, đôi một cách nhau ít nhất $3$. Thật vậy, $T$ tăng mọi chỉ số thêm $1$; thao tác kia tăng thêm $3$ rồi chèn chỉ số $0$.

    Gọi $w_j$ là tọa độ thứ ba của $T^jv$. Ta có $w_0=1,w_1=2,w_2=3$ và $w_j=w_{j-1}+w_{j-3}$ với $j\ge 3$. Mọi tổng với chỉ số lớn nhất nhỏ hơn $m$ đều nhỏ hơn $w_m$. Quy nạp theo $m$: kiểm tra trực tiếp $m=0,1,2$. Với $m\ge 3$, nếu thiếu chỉ số $m-1$, áp dụng giả thiết quy nạp. Nếu có $m-1$ thì các chỉ số còn lại nhỏ hơn $m-3$, nên tổng nhỏ hơn $w_{m-1}+w_{m-3}=w_m$.

    Vì dãy $w_j$ tăng, cách duy nhất để tọa độ cuối bằng $w_m$ là chỉ có hạng $T^mv$. Mỗi lần dùng thao tác thứ hai làm tăng số hạng, nên phải dùng đúng $m$ thao tác thứ nhất. Dãy bắt đầu bằng $1,2,3,4,6,9,13,19,28,41,60,88,129$. Vì thế $6=w_4$ cần đúng $4$ lượt và $129=w_{12}$ cần đúng $12$ lượt.`
  },
  '2026.6': {
    idea: 'Đa thức nghịch đảo làm rõ số nghiệm của Q. Ba bất đẳng thức Viète thu hẹp bài toán cực tiểu còn sáu bộ hệ số.',
    tex: String.raw`\textbf{a)} Đảo nghiệm dương bằng cách xét $-x^3Q(1/x)=R(x)=x^3-4x^2+5x-1$. Ta có $R'(x)=(x-1)(3x-5)$. Vì $R(0)<0$, $R(1)=1$ và $R(5/3)=23/27>0$, đồ thị cắt trục đúng một lần trên $(0,+\infty)$. Vậy $Q$ có đúng một nghiệm dương.

    \textbf{b)} Đổi dấu nếu cần và viết $P(x)=Ax^3-Bx^2+Cx-D$ với $A,B,C,D$ nguyên dương theo Viète. Ba nghiệm dương phân biệt cho $B^2>3AC$ và $C^2>3BD$ bằng bất đẳng thức tổng bình phương, lần lượt áp dụng cho các nghiệm và nghịch đảo của chúng. Nhân hai bất đẳng thức này thu được $BC>9AD$.

    Nếu $A+B+C+D\le 12$ thì $B+C\le 10$ và $BC\le 25$, suy ra $AD\le 2$. Thử các cặp $(A,D)=(1,1),(1,2),(2,1)$ với $B+C\le 12-A-D$ và ba bất đẳng thức trên, còn đúng các bộ $(A,B,C,D)$ sau:
    \[
      (1,4,4,1),\ (1,5,5,1),\ (1,4,5,2),\ (2,5,4,1),\ (1,4,5,1),\ (1,5,4,1).
    \]
    Bốn bộ đầu cho nghiệm $1$, hai bộ cuối lần lượt cho $R$ và $Q$. Do đó $S\ge 13$.

    Đa thức $x^3-5x^2+6x-1$ đổi dấu liên tiếp tại $0,1,2,4$, nên có ba nghiệm dương phân biệt. Nó không nhận $\pm1$ làm nghiệm, và định lý nghiệm hữu tỉ cho biết không còn ứng viên nào khác. Vậy $S_{\min}=13$.`
  },
  '2026.7': {
    idea: 'So sánh số bước tối ưu bằng 1 và a trước và sau khi thay một bước b.',
    tex: String.raw`\textbf{a)} Với $m=18$, cách tham lam dùng $14+1+1+1+1$, trong khi $6+6+6$ chỉ dùng ba bước.

    \textbf{b)} Gọi $g(t)=\lfloor t/a\rfloor+(t\bmod a)$, số bước ít nhất dùng các độ dài $1,a$ để đi $t$. Nếu $g(t+b)\ge  g(t)+1$ với mọi $t\ge 0$, thay một bước $b$ bằng các bước ngắn không thể cải thiện lời giải, kể cả khi thay nhiều bước $b$ liên tiếp. Ngược lại, nếu bất đẳng thức sai ở một $t<a$, lấy $m=t+b$; cách tham lam dùng đúng một bước $b$, và dùng các bước ngắn cho cả $m$ tốt hơn.

    Viết $b=qa+r$, $0\le  r<a$, và $s=t\bmod a$. Khi $s+r<a$, hiệu $g(t+b)-g(t)$ bằng $q+r$. Khi $s+r\ge  a$, hiệu bằng $q+r+1-a$. Vậy chiến thuật thắng với mọi $m$ khi và chỉ khi $r=0$ hoặc $q+r\ge  a$. Trong trường hợp điều kiện sai, có thể lấy $t=a-r<a$ như trên.

    Đếm theo $a$ và $q$, với $2\le  a\le 99$ và $1\le  q\le \lfloor100/a\rfloor$. Có một lựa chọn $r=0$ nếu $q\ge 2$. Các lựa chọn dương chạy từ $\max(1,a-q)$ đến $\min(a-1,100-aq)$. Do đó số cặp là
    \[
      \sum_{a=2}^{99}\sum_{q=1}^{\lfloor100/a\rfloor}
      \left(\mathbf1_{q\ge2}+\max\{0,\min(a-1,100-aq)-\max(1,a-q)+1\}\right)=1086.
    \]
    Để kiểm tra phép cộng, nhóm theo các khoảng $b=3$ đến $10$, $11$ đến $20$, rồi tiếp tục từng chục đến $100$, thu được lần lượt $19,52,75,94,109,124,136,148,159,170$ cặp.`
  }
};
