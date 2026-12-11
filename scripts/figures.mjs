// Each target is a label or a worked-example number from LT-VMO-2027.
export const figures = [
  {
    name: 'ptolemy', target: 'dl:hh-stewart-ptolemy-casey',
    caption: 'Định lý Ptolemy: tứ giác ABCD nội tiếp, với hai đường chéo AC và BD.',
    tikz: String.raw`
      \draw[guide] (0,0) circle (1.6);
      \coordinate (A) at (110:1.6); \coordinate (B) at (198:1.6);
      \coordinate (C) at (285:1.6); \coordinate (D) at (18:1.6);
      \draw[edge] (A)--(B)--(C)--(D)--cycle;
      \draw[dashed] (A)--(C) (B)--(D);
      \foreach \p/\where in {A/above,B/left,C/below,D/right}
        \node[dot,label=\where:$\p$] at (\p) {};
    `
  },
  {
    name: 'ravi', target: 'tomtat:64',
    caption: 'Phép thế Ravi: các đoạn tiếp tuyến từ A, B và C có độ dài lần lượt là x, y và z.',
    tikz: String.raw`
      \coordinate (B) at (0,0); \coordinate (C) at (5,0); \coordinate (A) at (1.4,2.8);
      \pgfmathsetmacro{\ab}{sqrt(1.4^2+2.8^2)}
      \pgfmathsetmacro{\ac}{sqrt(3.6^2+2.8^2)}
      \coordinate (I) at ({(7+5*\ab)/(5+\ab+\ac)},{14/(5+\ab+\ac)});
      \coordinate (D) at (I|-B);
      \coordinate (E) at ($(A)!(I)!(C)$); \coordinate (F) at ($(A)!(I)!(B)$);
      \draw[guide] (I) circle ({14/(5+\ab+\ac)});
      \draw[edge] (A)--node[left]{$x$}(F)--node[left]{$y$}(B)
        --node[below]{$y$}(D)--node[below]{$z$}(C)--node[above right]{$z$}(E)
        --node[above right]{$x$}(A);
      \foreach \p/\where in {A/above,B/below left,C/below right,I/above}
        \node[dot,label=\where:$\p$] at (\p) {};
      \foreach \p in {D,E,F} \node[dot] at (\p) {};
    `
  },
  {
    name: 'power-of-a-point', target: 'tomtat:65',
    caption: 'Phương tích tại M: cát tuyến MAB và tiếp tuyến MT của đường tròn (O).',
    tikz: String.raw`
      \coordinate (O) at (0,0); \coordinate (M) at (3.2,0);
      \coordinate (A) at (1.65,0); \coordinate (B) at (-1.65,0);
      \coordinate (T) at ({1.65^2/3.2},{sqrt(1.65^2-(1.65^2/3.2)^2)});
      \draw[edge] (O) circle (1.65);
      \draw[edge] (B)--(M)--(T);
      \draw[guide,dashed] (O)--(T);
      \pic[draw,angle radius=2.5mm]{right angle=O--T--M};
      \foreach \p/\where in {O/below,M/right,A/below right,B/left,T/above}
        \node[dot,label=\where:$\p$] at (\p) {};
    `
  },
  {
    name: 'radical-axis', target: 'dl:hh-tuyen-tinh-phuong-tich',
    caption: 'Hiệu phương tích: H là hình chiếu vuông góc của P lên trục đẳng phương d.',
    tikz: String.raw`
      \coordinate (O1) at (-1.1,0); \coordinate (O2) at (1.1,0);
      \coordinate (H) at (0,.7); \coordinate (P) at (2.1,.7);
      \coordinate (U) at (0,1.8);
      \draw[guide] (O1) circle (1.45) (O2) circle (1.45);
      \draw[dashed] (O1)--(O2);
      \draw[edge] (0,-1.7)--(U) node[above]{$d$};
      \draw[edge] (H)--(P);
      \pic[draw,angle radius=2.5mm]{right angle=P--H--U};
      \foreach \p/\where/\name in {O1/below/O_1,O2/below/O_2,H/left/H,P/right/P}
        \node[dot,label=\where:$\name$] at (\p) {};
    `
  },
  {
    name: 'polar-line', target: 'tomtat:68',
    caption: 'Đường đối cực của P đi qua P′ và qua hai tiếp điểm của các tiếp tuyến kẻ từ P.',
    tikz: String.raw`
      \coordinate (O) at (0,0); \coordinate (P) at (3,0);
      \pgfmathsetmacro{\q}{1.6^2/3}
      \pgfmathsetmacro{\t}{sqrt(1.6^2-\q^2)}
      \coordinate (Q) at (\q,0);
      \draw[edge] (O) circle (1.6);
      \draw[guide,dashed] (O)--(P);
      \draw[guide] (\q,\t)--(P)--(\q,-\t);
      \draw[edge] (\q,-1.85)--(\q,1.85) node[above]{$p_P$};
      \node[dot,label=below:$O$] at (O) {};
      \node[dot,label=right:$P$] at (P) {};
      \node[dot,label=below left:$P'$] at (Q) {};
      \node[dot] at (\q,\t) {}; \node[dot] at (\q,-\t) {};
    `
  },
  {
    name: 'antihomologous', target: 'bd:hh-chong-doi-xung',
    caption: 'Hai đường tròn vị tự tâm S. Cát tuyến đi qua S cho các cặp tương ứng ngược A₁, B₂ và B₁, A₂.',
    tikz: String.raw`
      \draw[edge] (2.6,0) circle (.6) (5.2,0) circle (1.2);
      \draw[guide] (-.15,0)--(6.65,0) node[right]{$d$};
      \foreach \x/\where/\name in {0/below/S,2/above left/A_1,3.2/above right/B_1,4/above left/A_2,6.4/above right/B_2,2.6/below/O_1,5.2/below/O_2}
        \node[dot,label=\where:$\name$] at (\x,0) {};
    `
  },
  {
    name: 'reflected-homothety', target: 'bd:hh-vi-tu-doi-xung-cau-hinh',
    caption: 'Hai chân đường cao E và F. Phép vị tự đối xứng theo phân giác tại A biến tam giác ABC thành tam giác AEF.',
    tikz: String.raw`
      \coordinate (A) at (0,0); \coordinate (B) at (4,0); \coordinate (C) at (60:3);
      \coordinate (E) at (60:2); \coordinate (F) at (1.5,0);
      \fill[black!12] (A)--(E)--(F)--cycle;
      \draw[edge] (A)--(B)--(C)--cycle (E)--(F);
      \draw[guide] (B)--(E) (C)--(F);
      \draw[dashed] (A)--(30:3.3) node[right]{$\ell_A$};
      \foreach \p/\where in {A/below left,B/below right,C/above,E/above left,F/below}
        \node[dot,label=\where:$\p$] at (\p) {};
    `
  },
  {
    name: 'symmedian', target: 'bd:hh-doi-trung-humpty-dumpty',
    caption: 'Trung tuyến AM và đường đối trung AS. Hai tiếp tuyến tại B và C gặp nhau ở T trên đường thẳng AS.',
    tikz: String.raw`
      \coordinate (A) at (145:2); \coordinate (B) at (-1.2,-1.6); \coordinate (C) at (1.2,-1.6);
      \coordinate (M) at (0,-1.6); \coordinate (T) at (0,-2.5);
      \path[name path=at] (A)--(T); \path[name path=bc] (B)--(C);
      \path[name intersections={of=at and bc,by=K}];
      \draw[guide] (0,0) circle (2) (B)--(T)--(C);
      \draw[edge] (A)--(B)--(C)--cycle (A)--(T);
      \draw[dashed] (A)--(M);
      \foreach \p/\where in {A/above left,B/below left,C/below right,M/above right,T/below}
        \node[dot,label=\where:$\p$] at (\p) {};
      \node[dot,label=below left:$S$] at (K) {};
    `
  },
  {
    name: 'coordinate-secant', target: 'bd:hh-descartes-kiem-soat',
    caption: 'Cát tuyến d qua điểm cố định C trên trục Ox, cắt đường tròn tại M và N.',
    tikz: String.raw`
      \draw[edge] (0,0) circle (1.7);
      \draw[guide,->] (-2.05,0)--(2.12,0) node[right]{$x$};
      \draw[guide,->] (0,-2.05)--(0,2.08) node[above]{$y$};
      \pgfmathsetmacro{\discr}{sqrt((.37*.61)^2+(1+.37^2)*(1.7^2-.61^2))}
      \pgfmathsetmacro{\ym}{(-.37*.61+\discr)/(1+.37^2)}
      \pgfmathsetmacro{\yn}{(-.37*.61-\discr)/(1+.37^2)}
      \coordinate (M) at ({.61+.37*\ym},\ym);
      \coordinate (N) at ({.61+.37*\yn},\yn);
      \draw[edge] (-.13,-2)--(1.35,2) node[right]{$d$};
      \node[dot,label=below left:$O$] at (0,0) {};
      \node[dot,label=below right:$C$] at (.61,0) {};
      \node[dot,label=right:$M$] at (M) {};
      \node[dot,label=left:$N$] at (N) {};
    `
  },
  {
    name: 'nonadjacent-circle', target: 'ex:43.1',
    caption: 'Ví dụ n = 8, k = 3. Các điểm 1, 3 và 6 được chọn. Điểm 8 và điểm 1 cũng kề nhau.',
    tikz: String.raw`
      \foreach \i in {1,...,8} \coordinate (P\i) at ({90-(\i-1)*45}:1.35);
      \draw[guide] (0,0) circle (1.35);
      \foreach \i in {1,...,8} {
        \node[dot,fill=white,draw=black,minimum size=5pt] at (P\i) {};
        \node at ({90-(\i-1)*45}:1.68) {$\i$};
      }
      \foreach \i in {1,3,6} \node[dot,minimum size=5pt] at (P\i) {};
    `
  },
  {
    name: 'binary-grid', target: 'ex:44.1',
    caption: 'Mẫu bị cấm: bốn ô mang số 1 ở giao của cùng hai hàng và hai cột.',
    tikz: String.raw`
      \foreach \x in {0,3} \foreach \y in {0,2}
        \fill[black!15] (\x,\y) rectangle ++(1,1);
      \draw[guide] (0,0) grid (4,3);
      \draw[dashed] (.5,.5) rectangle (3.5,2.5);
      \foreach \x/\y/\v in {0/0/1,1/0/0,2/0/0,3/0/1,0/1/0,1/1/1,2/1/0,3/1/0,0/2/1,1/2/0,2/2/0,3/2/1}
        \node[fill=white,inner sep=1.5pt] at (\x+.5,\y+.5) {$\v$};
    `
  },
  {
    name: 'tree-diameter', target: 'ex:51.1',
    caption: 'Hai đường đi dài nhất có phần ngoài khác nhau nhưng cùng đi qua đoạn ở giữa và đỉnh c.',
    tikz: String.raw`
      \foreach \p/\x/\y in {A/-2/1,B/-2/-1,C/0/0,D/2/1,E/2/-1,F/0/1.25,L/-1.25/0,R/1.25/0}
        \coordinate (\p) at (\x,\y);
      \draw[edge] (A)--(L)--(C)--(R)--(E);
      \draw[edge,dashed] (B)--(L) (R)--(D);
      \draw[guide] (C)--(F);
      \foreach \p in {A,B,D,E,F,L,R} \node[dot] at (\p) {};
      \node[dot,label=below:$c$] at (C) {};
    `
  },
  {
    name: 'hall-cards', target: 'ex:52.1',
    caption: 'Mỗi cạnh nối một đống thẻ Pᵢ với một số xuất hiện trong đống. Các cạnh liền là một cách chọn đủ ba số khác nhau.',
    tikz: String.raw`
      \foreach \i in {1,2,3} {
        \coordinate (P\i) at (0,-\i);
        \coordinate (V\i) at (3.4,-\i);
      }
      \draw[guide,dashed] (P1)--(V2) (P2)--(V3) (P3)--(V1);
      \foreach \i in {1,2,3} {
        \draw[edge] (P\i)--(V\i);
        \node[dot,label=left:$P_\i$] at (P\i) {};
        \node[dot,label=right:$\i$] at (V\i) {};
      }
    `
  },
  {
    name: 'goodman', target: 'ex:53.1',
    caption: 'Trên K₄, nét liền và nét đứt biểu diễn hai màu cạnh. Tam giác ABC có ba cạnh cùng kiểu nét.',
    tikz: String.raw`
      \coordinate (A) at (0,1.55); \coordinate (B) at (-1.55,-.95);
      \coordinate (C) at (1.55,-.95); \coordinate (D) at (.15,-.2);
      \draw[edge] (A)--(B)--(C)--cycle;
      \draw[edge,dashed] (D)--(A) (D)--(B) (D)--(C);
      \foreach \p/\where in {A/above,B/below left,C/below right,D/below}
        \node[dot,label=\where:$\p$] at (\p) {};
    `
  },
  {
    name: 'unit-distance', target: 'ex:54.1',
    caption: 'Minh họa đồ thị khoảng cách đơn vị. Chỉ những cặp điểm cách nhau đúng một đơn vị mới được nối.',
    tikz: String.raw`
      \begin{scope}[scale=1.18]
        \coordinate (A) at (0,0); \coordinate (B) at (1,0); \coordinate (C) at (2,0);
        \coordinate (D) at (.5,{sqrt(3)/2}); \coordinate (E) at (1.5,{sqrt(3)/2});
        \coordinate (F) at (1,{sqrt(3)});
        \draw[edge] (A)--(B)--(C)--(E)--(F)--(D)--(A) (D)--(B)--(E)--(D);
        \node[below] at (.5,0) {$1$};
        \foreach \p in {A,B,C,D,E,F} \node[dot] at (\p) {};
      \end{scope}
    `
  },
  {
    name: 'bar-tiling', target: 'ex:56.1',
    caption: 'Bảng 4 × 6 được lát bằng các thanh 1 × 3. Nét đậm đánh dấu biên các thanh.',
    tikz: String.raw`
      \begin{scope}[x=.65cm,y=.65cm]
        \fill[black!12] (0,0) rectangle (3,1) (3,1) rectangle (6,2)
          (0,2) rectangle (3,3) (3,3) rectangle (6,4);
        \draw[guide,dotted] (0,0) grid (6,4);
        \draw[edge] (0,0) rectangle (6,4) (3,0)--(3,4);
        \foreach \y in {1,2,3} \draw[edge] (0,\y)--(6,\y);
        \node[below] at (3,0) {$6$}; \node[left] at (0,2) {$4$};
      \end{scope}
    `
  },
  {
    name: 'matching-game', target: 'ex:58.1',
    caption: 'Một lượt chơi v₁, v₂, v₃, v₄. Các cạnh đậm v₁v₂, v₃v₄ và v₅v₆ tạo thành một bộ ghép cặp hoàn hảo.',
    tikz: String.raw`
      \foreach \i in {1,...,6} \coordinate (V\i) at ({150-(\i-1)*60}:1.47);
      \draw[guide,dashed] (V2)--(V3) (V4)--(V5) (V6)--(V1) (V2)--(V5);
      \draw[very thick] (V1)--(V2) (V3)--(V4) (V5)--(V6);
      \foreach \i in {1,...,6} {
        \node[dot] at (V\i) {};
        \node at ({150-(\i-1)*60}:1.85) {$v_\i$};
      }
    `
  }
];
