const D = material.D,
  art = `<svg viewBox="0 0 450 270" class="art" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="leaf" x2="0.7" y2="1"><stop stop-color="#c1dca8"/><stop offset="1" stop-color="#4e9476"/></linearGradient><linearGradient id="petal" x2=".35" y2="1"><stop stop-color="#a8b998"/><stop offset=".4" stop-color="#edeecf"/><stop offset="1" stop-color="#fffce6"/></linearGradient>
<g id="lf"><path d="M0 0Q30 -36 112 -9Q46 26 0 0" fill="url(#leaf)" stroke="#abcfa4" stroke-width=".65"/><path d="M0 0Q47 -5 112 -9" stroke="#174f43" fill="none"/><path d="M4 -0.344 q6 5.785714285714286 2.6 2.739237917493712" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M4 -0.344 q6 -5.785714285714286 2.6 -4.739237917493712" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M7 -0.602 q6 5.625 4.55 4.214208695279246" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M7 -0.602 q6 -5.625 4.55 -6.214208695279246" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M10 -0.8599999999999999 q6 5.464285714285714 6.5 5.425882362840372" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M10 -0.8599999999999999 q6 -5.464285714285714 6.5 -7.425882362840372" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M13 -1.1179999999999999 q6 5.303571428571429 8.450000000000001 6.469898632885656" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M13 -1.1179999999999999 q6 -5.303571428571429 8.450000000000001 -8.469898632885656" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M16 -1.376 q6 5.142857142857143 10.4 7.387612796510201" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M16 -1.376 q6 -5.142857142857143 10.4 -9.3876127965102" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M19 -1.634 q6 4.982142857142857 12.35 8.200762020190378" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M19 -1.634 q6 -4.982142857142857 12.35 -10.200762020190378" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M22 -1.892 q6 4.821428571428571 14.3 8.922026780384162" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M22 -1.892 q6 -4.821428571428571 14.3 -10.922026780384162" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M25 -2.15 q6 4.660714285714286 16.25 9.559281152631062" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M25 -2.15 q6 -4.660714285714286 16.25 -11.559281152631062" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M28 -2.408 q6 4.5 18 10.117609527778841" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M28 -2.408 q6 -4.5 18 -12.117609527778841" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M31 -2.666 q6 4.339285714285714 18 10.60037542712037" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M31 -2.666 q6 -4.339285714285714 18 -12.60037542712037" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M34 -2.924 q6 4.178571428571429 18 11.009834582679039" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M34 -2.924 q6 -4.178571428571429 18 -13.009834582679039" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M37 -3.182 q6 4.017857142857143 18 11.347507583893497" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M37 -3.182 q6 -4.017857142857143 18 -13.347507583893497" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M40 -3.4399999999999995 q6 3.8571428571428568 18 11.614415956877384" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M40 -3.4399999999999995 q6 -3.8571428571428568 18 -13.614415956877384" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M43 -3.6979999999999995 q6 3.6964285714285716 18 11.81123562110948" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M43 -3.6979999999999995 q6 -3.6964285714285716 18 -13.81123562110948" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M46 -3.9559999999999995 q6 3.5357142857142856 18 11.93839731404367" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M46 -3.9559999999999995 q6 -3.5357142857142856 18 -13.93839731404367" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M49 -4.2139999999999995 q6 3.375 18 11.996150790932246" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M49 -4.2139999999999995 q6 -3.375 18 -13.996150790932246" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M52 -4.4719999999999995 q6 3.2142857142857144 18 11.984602401811195" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M52 -4.4719999999999995 q6 -3.2142857142857144 18 -13.984602401811195" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M55 -4.7299999999999995 q6 3.0535714285714284 18 11.90373122790087" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M55 -4.7299999999999995 q6 -3.0535714285714284 18 -13.90373122790087" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M58 -4.9879999999999995 q6 2.8928571428571423 18 11.753385899716573" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M58 -4.9879999999999995 q6 -2.8928571428571423 18 -13.753385899716573" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M61 -5.2459999999999996 q6 2.7321428571428577 18 11.533261683388812" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M61 -5.2459999999999996 q6 -2.7321428571428577 18 -13.533261683388812" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M64 -5.504 q6 2.5714285714285716 18 11.24285478534681" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M64 -5.504 q6 -2.5714285714285716 18 -13.24285478534681" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M67 -5.762 q6 2.4107142857142856 18 10.881387424257536" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M67 -5.762 q6 -2.4107142857142856 18 -12.881387424257536" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M70 -6.02 q6 2.25 18 10.447692074774737" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M70 -6.02 q6 -2.25 18 -12.447692074774737" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M73 -6.278 q6 2.0892857142857144 18 9.940034637431738" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M73 -6.278 q6 -2.0892857142857144 18 -11.940034637431738" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M76 -6.536 q6 1.9285714285714284 18 9.355840564456823" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M76 -6.536 q6 -1.9285714285714284 18 -11.355840564456823" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M79 -6.794 q6 1.7678571428571426 18 8.691257297202542" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M79 -6.794 q6 -1.7678571428571426 18 -10.691257297202542" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M82 -7.052 q6 1.6071428571428574 18 7.940421798957654" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M82 -7.052 q6 -1.6071428571428574 18 -9.940421798957654" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M85 -7.31 q6 1.4464285714285716 18 7.094153033909311" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M85 -7.31 q6 -1.4464285714285716 18 -9.094153033909311" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M88 -7.568 q6 1.2857142857142858 18 6.1374030638610035" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M88 -7.568 q6 -1.2857142857142858 18 -8.137403063861004" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M91 -7.826 q6 1.125 18 5.0436258133543435" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/><path d="M91 -7.826 q6 -1.125 18 -7.0436258133543435" fill="none" stroke="#164737" opacity=".65" stroke-width=".6"/></g><g id="pt"><path d="M0 1C-8 -12 -27 -31 -21 -48Q-17 -60 -4 -56Q8 -65 18 -54C32 -38 13 -9 0 1Z" fill="url(#petal)" stroke="#9aad8e" stroke-width=".75"/><path d="M0 0 Q-22.950000000000003 -35 -17 -51" fill="none" stroke="#888f66" opacity=".6" stroke-width=".42"/><path d="M0 0 Q-20.25 -35 -15 -48" fill="none" stroke="#888f66" opacity=".6" stroke-width=".42"/><path d="M0 0 Q-17.55 -35 -13 -45" fill="none" stroke="#888f66" opacity=".6" stroke-width=".42"/><path d="M0 0 Q-14.850000000000001 -35 -11 -41" fill="none" stroke="#888f66" opacity=".6" stroke-width=".42"/><path d="M0 0 Q-12.15 -35 -9 -42" fill="none" stroke="#888f66" opacity=".6" stroke-width=".42"/><path d="M0 0 Q-9.450000000000001 -35 -7 -37" fill="none" stroke="#888f66" opacity=".6" stroke-width=".42"/><path d="M0 0 Q-6.75 -35 -5 -47" fill="none" stroke="#888f66" opacity=".6" stroke-width=".42"/><path d="M0 0 Q-4.050000000000001 -35 -3 -53" fill="none" stroke="#888f66" opacity=".6" stroke-width=".42"/><path d="M0 0 Q-1.35 -35 -1 -51" fill="none" stroke="#888f66" opacity=".6" stroke-width=".42"/><path d="M0 0 Q1.35 -35 1 -39" fill="none" stroke="#888f66" opacity=".6" stroke-width=".42"/><path d="M0 0 Q4.050000000000001 -35 3 -47" fill="none" stroke="#888f66" opacity=".6" stroke-width=".42"/><path d="M0 0 Q6.75 -35 5 -54" fill="none" stroke="#888f66" opacity=".6" stroke-width=".42"/><path d="M0 0 Q9.450000000000001 -35 7 -38" fill="none" stroke="#888f66" opacity=".6" stroke-width=".42"/><path d="M0 0 Q12.15 -35 9 -49" fill="none" stroke="#888f66" opacity=".6" stroke-width=".42"/><path d="M0 0 Q14.850000000000001 -35 11 -42" fill="none" stroke="#888f66" opacity=".6" stroke-width=".42"/><path d="M0 0 Q17.55 -35 13 -51" fill="none" stroke="#888f66" opacity=".6" stroke-width=".42"/><path d="M0 0 Q20.25 -35 15 -50" fill="none" stroke="#888f66" opacity=".6" stroke-width=".42"/><path d="M0 0 Q22.950000000000003 -35 17 -42" fill="none" stroke="#888f66" opacity=".6" stroke-width=".42"/></g><g id="flower"><use href="#pt" transform="rotate(0) scale(0.86)"/><use href="#pt" transform="rotate(45) scale(0.83)"/><use href="#pt" transform="rotate(90) scale(0.85)"/><use href="#pt" transform="rotate(135) scale(1.03)"/><use href="#pt" transform="rotate(180) scale(1.06)"/><use href="#pt" transform="rotate(225) scale(0.84)"/><use href="#pt" transform="rotate(270) scale(0.99)"/><use href="#pt" transform="rotate(315) scale(1.01)"/><circle r="13" fill="#cc9939"/><circle cx="0.00" cy="0.00" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="0.93" cy="-1.02" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="-1.94" cy="0.17" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="1.90" cy="1.45" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="-0.48" cy="-2.72" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="-1.66" cy="2.60" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="3.26" cy="-0.88" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="-3.24" cy="-1.68" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="1.34" cy="3.67" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="1.58" cy="-3.83" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="-3.95" cy="1.85" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="4.37" cy="1.37" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="-2.40" cy="-4.14" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="-1.07" cy="4.86" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="4.22" cy="-2.97" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="-5.30" cy="-0.68" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="3.56" cy="4.22" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="0.23" cy="-5.69" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="-4.13" cy="4.15" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="6.01" cy="-0.28" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="-4.74" cy="-3.95" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="0.85" cy="6.27" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="3.69" cy="-5.32" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="-6.46" cy="1.46" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="5.87" cy="3.36" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="-2.10" cy="-6.57" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="-2.95" cy="6.39" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="6.61" cy="-2.77" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="-6.87" cy="-2.46" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="3.46" cy="6.57" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="1.92" cy="-7.31" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="-6.46" cy="4.16" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="7.70" cy="1.31" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="-4.86" cy="-6.26" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="-0.65" cy="8.02" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="5.99" cy="-5.55" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="-8.28" cy="0.05" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="6.22" cy="5.63" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="-0.80" cy="-8.47" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="-5.20" cy="6.87" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="8.58" cy="-1.57" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="-7.49" cy="-4.69" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="2.38" cy="8.62" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="4.12" cy="-8.06" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="-8.58" cy="3.20" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="8.58" cy="3.48" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="-4.02" cy="-8.45" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="-2.77" cy="9.05" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="8.24" cy="-4.85" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="-9.45" cy="-2.01" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="5.67" cy="7.94" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="1.20" cy="-9.78" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="-7.57" cy="6.46" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="10.04" cy="0.35" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="-7.24" cy="-7.10" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="0.54" cy="10.22" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="6.56" cy="-7.97" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="-10.32" cy="1.46" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="8.67" cy="5.94" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="-2.40" cy="-10.32" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="-5.25" cy="9.31" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="10.24" cy="-3.35" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="-9.90" cy="-4.49" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="4.30" cy="10.07" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="3.66" cy="-10.42" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="-9.81" cy="5.25" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="10.86" cy="2.78" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="-6.18" cy="-9.46" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="-1.84" cy="11.23" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="9.01" cy="-7.09" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="-11.51" cy="-0.87" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="7.96" cy="8.48" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="-0.15" cy="-11.71" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="-7.86" cy="8.79" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="11.81" cy="-1.19" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="-9.57" cy="-7.15" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="2.24" cy="11.82" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="6.37" cy="-10.30" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="-11.73" cy="3.31" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="10.96" cy="5.52" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="-4.38" cy="-11.54" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="-4.59" cy="11.54" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="11.25" cy="-5.44" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="-12.04" cy="-3.61" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="6.48" cy="10.86" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="2.57" cy="-12.46" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="-10.37" cy="7.49" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="12.79" cy="1.49" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="-8.47" cy="-9.79" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="-0.37" cy="13.01" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="9.11" cy="-9.40" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="-13.14" cy="0.78" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="10.27" cy="8.35" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="-1.95" cy="-13.16" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="-7.50" cy="11.08" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="13.08" cy="-3.13" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="-11.82" cy="-6.57" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="4.30" cy="12.89" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="5.56" cy="-12.48" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="-12.59" cy="5.47" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="13.05" cy="4.50" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="-6.62" cy="-12.19" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="-3.37" cy="13.52" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="11.68" cy="-7.73" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="-13.90" cy="-2.20" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="8.81" cy="11.06" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="0.98" cy="-14.17" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="-10.34" cy="9.84" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="14.34" cy="-0.27" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="-10.80" cy="-9.53" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="1.53" cy="14.39" r="1.44" fill="#e4ad41" stroke="#78502d" stroke-width=".5"/><circle cx="8.63" cy="-11.70" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="-14.33" cy="2.81" r="1.44" fill="#ffe3a2" stroke="#78502d" stroke-width=".5"/><circle cx="12.52" cy="7.64" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/><circle cx="-4.09" cy="-14.15" r="1.44" fill="#f4d684" stroke="#78502d" stroke-width=".5"/></g></defs>
<g fill="none" stroke="#c2e2bd" opacity=".28" stroke-width=".7"><circle cx="239" cy="148" r="123"/><circle cx="239" cy="148" r="130" stroke-dasharray="2 5"/><path d="M35 148h395M239 0v270M96 57l290 188M70 224L392 50" stroke-dasharray="3 5"/><path d="M88 84h16m-8 -8v16M372 152h13m-6 -6v13M333 23h8m-4 -4v8M97 199h9m-4 -5v9"/></g>
<g stroke="#b1c992" stroke-width="3" fill="none"><path d="M148 301Q253 205 261 93M216 213Q285 191 349 84M202 235Q187 173 142 124M217 218Q303 172 406 205M192 245Q159 209 80 230"/></g><use href="#lf" transform="translate(160 222) rotate(195) scale(0.86)"/><use href="#lf" transform="translate(137 223) rotate(156) scale(0.61)"/><use href="#lf" transform="translate(188 234) rotate(176) scale(0.56)"/><use href="#lf" transform="translate(182 185) rotate(-116) scale(0.99)"/><use href="#lf" transform="translate(193 213) rotate(221) scale(0.78)"/><use href="#lf" transform="translate(173 162) rotate(-163) scale(0.65)"/><use href="#lf" transform="translate(224 196) rotate(-96) scale(0.9)"/><use href="#lf" transform="translate(237 164) rotate(-44) scale(1.42)"/><use href="#lf" transform="translate(244 137) rotate(-125) scale(1.23)"/><use href="#lf" transform="translate(241 145) rotate(-91) scale(1.11)"/><use href="#lf" transform="translate(271 174) rotate(-63) scale(0.88)"/><use href="#lf" transform="translate(290 157) rotate(-3) scale(0.91)"/><use href="#lf" transform="translate(316 131) rotate(-15) scale(0.9)"/><use href="#lf" transform="translate(332 115) rotate(-74) scale(0.61)"/><use href="#lf" transform="translate(359 196) rotate(-23) scale(0.67)"/><use href="#lf" transform="translate(334 195) rotate(34) scale(0.94)"/><use href="#lf" transform="translate(290 197) rotate(51) scale(1.12)"/><use href="#lf" transform="translate(245 205) rotate(31) scale(1.03)"/><use href="#lf" transform="translate(200 235) rotate(69) scale(0.83)"/><use href="#lf" transform="translate(215 216) rotate(-13) scale(0.69)"/><use href="#lf" transform="translate(193 241) rotate(160) scale(1.1)"/><use href="#flower" transform="translate(348 79) rotate(14) scale(0.52)"/><use href="#flower" transform="translate(134 114) rotate(21) scale(0.71)"/><use href="#flower" transform="translate(252 99) rotate(9) scale(1.12)"/></svg>`;

const paths = {
  home: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  book: "M12 6q-4-4-10-2v15q6-2 10 2 4-4 10-2V4q-6-2-10 2v15",
  cards: "M4 8h16v13H4zM6 5h12M8 2h8M8 13h8M8 17h4",
  lang: "M2 5h12M8 2v3M4 9l8 8M12 5Q10 14 2 17M12 21l5-13 5 13M14 17h6",
  wrong: "M6 3h13v18H6a2 2 0 0 1 0-4h13M4 19V5a2 2 0 0 1 2-2M9 8l5 5M14 8l-5 5",
  pen: "M14 4l6 6M3 21l5-1L22 6l-5-5L3 15zM12 21h9",
  stats: "M4 20v-7M11 20V4M18 20V8",
  set: "M3 7h4m5 0h9M3 17h10m5 0h3M12 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",
  cloud: "M7 18h10a4 4 0 0 0 .8-7.9A6 6 0 0 0 6.2 8.3 4.8 4.8 0 0 0 7 18Z",
  next: "M9 6l6 6-6 6",
  arrow: "M3 12h17m-7-7 7 7-7 7",
  back: "M21 12H4m7-7-7 7 7 7",
  time: "M12 7v5l4 2M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0",
  redo: "M3 5v6h6M3 11a9 9 0 1 1 2 7",
  ok: "M4 12l5 5L20 6",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "M5 5l14 14M19 5 5 19",
  cal: "M3 5h18v16H3zM7 3v4M17 3v4M3 10h18M7 15h2M13 15h3",
  help: "M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3q-1 .5-1 2M12 17v.2",
  star: "M12 2l3 6.5 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1Z",
  bulb: "M9 18h6m-5 3h4M9 15c0-2-4-3-4-7a7 7 0 0 1 14 0c0 4-4 5-4 7",
  leaf: "M5 19Q-1 6 21 3Q21 24 5 19M3 22l12-12",
  list: "M3 6l2 2 4-5M12 6h9M3 16l2 2 4-5M12 16h9",
};
const $ = (x) => document.getElementById(x),
  ic = (k, n = 19) =>
    `<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`,
  esc = (x) =>
    String(x ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;"),
  B = (s, fn, c = "", attr = "") =>
    `<button class="${c}" onclick="${fn}" ${attr}>${s}</button>`,
  tag = (s, c = "") => `<span class="tag ${c}">${s}</span>`,
  tile = (i, c = "") => `<span class="tile pill ${c}">${ic(i, 21)}</span>`,
  names = {
    home: "今日学习",
    book: "词组库",
    lang: "翻译专项",
    wrong: "错题本",
    star: "重点收藏",
    pen: "模拟考试",
    stats: "学习统计",
    set: "备份与设置",
  },
  kind = { w: "词组", s: "例句", t: "文章翻译", e: "2023 秋" },
  days = [[1, 2], [3, 5], [4, 6], [7, 8], []],
  titles = [
    "临床实践与传染病",
    "医学研究与健康生活",
    "中西医结合与临终关怀",
    "医疗决策与医学伦理",
    "全书回顾与模拟考试",
  ],
  levels = ["未学习", "待加强", "学习中", "独立答对", "稳定掌握"],
  colors = ["gray", "rose", "amber", "blue", ""],
  palette = ["#e6eeea", "#db7962", "#e8b45b", "#71a1cc", "#278463"],
  key = "xinglin.med.v1",
  now = () => {
    let d = new Date();
    return Math.floor(
      Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000,
    );
  },
  fmt = (n) => !Number.isFinite(n)?"待核对":
    new Date(n * 86400000).toISOString().slice(5, 10).replace("-", "/"),
  shuffle = (a) => {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1));
      [a[j], a[i]] = [a[i], a[j]];
    }
    return a;
  },
  defaults = () => ({
    v: 1,
    day: 0,
    start: now(),
    rec: {},
    star: {},
    edit: {},
    runs: {},
    done: {},
    group: 8,
    limit: 0,
    pass: 80,
    history: [],
    flex: false,
    open: false,
  });
let st = defaults(),
  offline = false,
  view = "home",
  listDay = -1,
  filt = "",
  query = "",
  rid = "",
  timer;
const r = (x) => st.rec[x.id] || {},
  lv = (x) => r(x).l || 0,
  a = (x) => st.edit[x.id]?.a || x.a,
  g = (x) => st.edit[x.id]?.g || x.g,
  ids = (xs) => xs.map((x) => x.id),
  due = () => D.filter((x) => r(x).due <= now()),
  count = (xs, fn) => xs.filter(fn).length,
  state = (x) => tag(levels[lv(x)], colors[lv(x)]),
  bar = (m, n) =>
    `<div class="bar"><i style="width:${(100 * m) / (n || 1)}%"></i></div>`,
  goBtn = (s, v, c = "plain") => B(s, `go('${v}')`, c),
  startBtn = (s, k, xs, mode = "learn", c = "btn") =>
    B(s, `start('${k}',[${ids(xs)}],'${mode}')`, c);
function toast(t) {
  $("toast").textContent = t;
  clearTimeout(timer);
  timer = setTimeout(() => ($("toast").textContent = ""), 3000);
}
function menu() {
  document.body.classList.toggle("menu");
}
function modal(title, html) {
  $("dlg").innerHTML =
    `<div class="spread cardhead"><h2>${title}</h2>${B(ic("close"), "$('dlg').close()", "sq", 'aria-label="关闭"')}</div>${html}`;
  $("dlg").showModal();
}
function help() {
  modal(
    "如何使用杏林词记",
    `<div class="stack"><b>每天从「开始学习」进入</b><p>先做到期复习，再分组看卡、填空、默写。默写后只讲解实际错处，可重写完整词组或句子，也可选「稍后再练」。结束后再做当日混测。天数可手动切换，复习按实际日期计算。</p><b>怎样算掌握？</b><p>看卡和填空记为学习中。完整默写无提示答对记为独立答对，隔天再次答对才算稳定掌握。错题会在本轮重练，次日再测。稳定后间隔 3 天、7 天复习。</p><b>判分与原文</b><p>忽略大小写、常规标点和空格差异，连字符可替换为空格。词组接受已收录的合理变体，整句默认比对指定版本。翻译练习模式可自行核对，不能自动判断任意译文语义。校对项可在题库查看和修改。</p><p>揭晓答案后，点单词卡片听独立发音。慢速播放保留原音调。点「我的联想」可添加自己的记法。词组和翻译共用首页选择的学习日。「翻译专项」每组最多 3 句。下方列表可筛选例句、文章翻译和历年题，列表筛选不影响当天分组练习。</p><p>共 247 道填空、43 条双语例句、24 条文章翻译和 5 条 2023 秋翻译。原文易错清单 20 条已关联，记忆提示为额外编写。资料仅用于英语练习。</p><b>保存与备份</b><p>学习记录会自动保存在当前浏览器或主屏幕 App 中，离线也能继续。打开「个人同步」生成或输入同步码，合并两边的记录。</p><p class="small">键盘快捷键：空格揭晓，回车提交或继续。</p></div>`,
  );
}
let srcURL;
function source(page = 1) {
  if (!srcURL)
    srcURL = URL.createObjectURL(
      new Blob([Uint8Array.from(atob(material.pdf), (c) => c.charCodeAt(0))], {
        type: "application/pdf",
      }),
    );
  window.open(srcURL + "#page=" + Number(page), "_blank", "noopener");
}
const sourceBtn = (x) =>
  B("查看原文 · p. " + x.p, "source(" + x.p + ")", "plain");
function nav() {
  $("side").innerHTML =
    `<div class="logo"><svg width="39" height="39" viewBox="0 0 40 40"><rect width="40" height="40" rx="12" fill="#17664e"/><path fill="#fffceb" d="M8 15q11 1 11 15Q7 28 8 15M21 30q0-18 12-19Q33 26 21 30"/><path stroke="#d9e9a2" stroke-width="2.6" d="M16 7v10m-5-5h10"/></svg><div><b>杏林词记</b><span>MEDICAL ENGLISH</span></div></div>` +
    Object.entries(names)
      .map(
        ([k, v]) =>
          (k == "book"
            ? '<div class="section">学习资料</div>'
            : k == "wrong"
              ? '<div class="section">复习与检验</div>'
              : k == "set"
                ? '<div class="foot">'
                : "") +
          goBtn(
            ic(k) +
              v +
              (k == "wrong" && D.some((x) => r(x).err)
                ? tag(
                    count(D, (x) => r(x).err),
                    "rose",
                  )
                : ""),
            k,
            "nav " + (view == k ? "active" : ""),
          ),
      )
      .join("") +
    `<div class="save"><span>专属访问码保护</span></div></div>`;
}
function go(v) {
  if (view == "run" && run()?.phase == "report" && v != "run") {
    delete st.runs[rid];
  }
  view = v;
  listDay = ["book","lang"].includes(v) ? st.day : -1;
  filt = query = "";
  document.body.classList.remove("menu");
  draw();
}
function draw(scroll = true) {
  stopVoice();
  save();
  nav();
  $("app").innerHTML =
    `<header class="spread"><div class="row">${B(ic("menu"), "menu()", "mob sq", 'aria-label="菜单"')}<h1>${names[view] || "专注练习"}</h1></div><div class="row mut small">${badge()}<span class="row hide">${ic("cal", 16)} ${new Date().toLocaleDateString("zh-CN", { month: "long", day: "numeric", weekday: "long" })}</span>${B(ic("help", 21), "help()", "sq", 'aria-label="使用说明" title="使用说明"')}</div></header>` +
    (view==="stats"?metrics():"") + (view==="wrong"?weakWords():"") + ({ home, stats, set: settings, pen: exams, run: study }[view] || library)();
  paintVersion();
  if (scroll) window.scrollTo(0, 0);
  document.querySelectorAll(".gap-input").forEach(growField)
  if(view==="run" && $("gap0") && !run().feedback){
    const el=$("gap"+(run().activeField||0))||$("gap0")
    el.focus({preventScroll:true})
    el.setSelectionRange(el.value.length,el.value.length)
  }
  if (view == "run" && $("ans")) {
    $("ans").focus({ preventScroll: true });
    $("ans").setSelectionRange($("ans").value.length, $("ans").value.length);
  }
}
function ring(xs) {
  let t = 0,
    bands = [],
    rows = "";
  for (let i of [4, 3, 2, 1, 0]) {
    let n = count(xs, (x) => lv(x) == i);
    bands.push(`${palette[i]} ${t}% ${(t += (100 * n) / xs.length)}%`);
    rows += `<div class="spread legend"><span><i style="background:${palette[i]}"></i>${levels[i]}</span><b>${n}</b></div>`;
  }
  return `<div class="ring" style="background:conic-gradient(${bands})"><div><b>${Math.round((count(xs, (x) => lv(x) == 4) * 100) / xs.length)}%</b><small>稳定掌握</small></div></div>${rows}`;
}
// One immutable pool per study day. Day 5 is a review drawn from the first four days.
const pools = days.map((us,d)=>D.filter(x=>d===4 ? (x.k==="w" && x.red) || x.k==="e" : us.includes(x.u))),
  daily = (d=st.day) => pools[d].slice(),
  weak = () => D.filter((x) => lv(x) == 1 || (r(x).err && lv(x) < 4)),
  completed = (x) => !!r(x).passed;
const isTranslation = x => ["s","t","e"].includes(x.k)
const sentenceOrder = (a,b) => a.u-b.u || a.id-b.id
function tabCount(pool,j){
  if(view==="lang")return count(pool,isTranslation)+" 句"
  if(view==="book")return count(pool,x=>x.k==="w")+" 词组"
  return j===4 ? "全书总测" : pool.length+" 题"
}
function dayTabs() {
  return `<div class="days">${pools.map((pool,j)=>B(
    `<b>Day ${j+1}</b><span>${tabCount(pool,j)}</span>`,
    `changeDay(${j})`,"day "+(j===st.day?"active":""),`aria-pressed="${j===st.day}"`
  )).join("")}</div>`
}
function changeDay(d) {
  st.day=d
  if(view==="lang"||view==="book")listDay=d
  filt=query=""
  draw()
}
function translationKey(d=st.day){
  return st.runs["s"+d] ? "s"+d : "t"+d
}
function translationBreakdown(xs) {
  return [["s","例句"],["t","文章翻译"],["e","历年题"]].map(([k,label])=>{
    const n=count(xs,x=>x.k===k)
    return n ? label+" "+n : ""
  }).filter(Boolean).join(" · ")
}
function tasks() {
  let all = daily(),
    ts = [],
    d = st.day;
  function push(k, i, label, desc, xs, mode, style = "") {
    let run = st.runs[k],
      total = mode==="learn" ? xs.length : run?.all.length ?? xs.length,
      done = mode==="learn" ? count(xs,completed)
        : run ? progress(run) : st.done[k] && mode!=="review" ? total : 0;
    ts.push({ k, i, label, desc, xs, mode, style, total, done, run });
  }
  if (due().length || st.runs.review)
    push(
      "review",
      "redo",
      "到期复习",
      "按记忆状态安排的复习题",
      due(),
      "review",
      "amber",
    );
  if (d < 4) {
    push("w"+d,"book","词组背诵","原题填空与完整默写",all.filter(x=>x.k==="w"),"learn")
    const sentences=all.filter(isTranslation).sort(sentenceOrder)
    // Keep an older sentence draft resumable before starting the remaining daily items.
    push(translationKey(d),"lang","翻译专项",translationBreakdown(sentences),sentences,"learn","amber")
    push(
      "mix" + d,
      "list",
      "当日综合检验",
      !st.done["mix" + d] && all.some((x) => !completed(x))
        ? "完成词组背诵和翻译专项后解锁"
        : "打乱顺序，闭卷检验",
      all,
      "exam",
      "gray",
    );
  } else {
    push(
      "priority",
      "star",
      "原文易错清单",
      "复习资料标记的词组",
      all.filter((x) => x.k==="w"),
      "test",
      "amber",
    );
    push(
      "past",
      "lang",
      "翻译专项",
      "2023 秋历年题复测",
      all.filter(isTranslation).sort(sentenceOrder),
      "test",
      "blue",
    );
    if (weak().length || st.runs.weak)
      push(
        "weak",
        "wrong",
        "薄弱项强化",
        "优先复习个人错题",
        weak(),
        "test",
        "rose",
      );
    push(
      "full",
      "list",
      "全书总测",
      "共 319 题，可随时暂停",
      D,
      "exam",
      "gray",
    );
  }
  return ts;
}
function launch(i) {
  let t = tasks()[i];
  if (!t) return draw();
  if (t.i==="lang") return go("lang");
  if (
    t.k.startsWith("mix") &&
    !t.run &&
    !st.done[t.k] &&
    daily().some((x) => !completed(x))
  )
    return toast("请先完成词组背诵和翻译专项的独立默写。");
  startTask(t)
}
function startTask(t) {
  if(t.run)return resume(t.k)
  let xs=t.xs
  if(t.mode==="learn"){
    if(t.done<t.total)xs=xs.filter(x=>!completed(x))
    if(st.limit)xs=xs.slice(0,st.limit)
  }
  start(t.k,ids(xs),t.mode)
}
function translationTask(){
  return tasks().find(t=>t.i==="lang")
}
function estimate(xs) {
  let arr = st.times || {},
    w = arr.w || [],
    s = arr.s || [],
    total = 0;
  for (let [k, data] of [
    ["w", w],
    ["s", s],
  ]) {
    let n = count(
      xs,
      (x) => !completed(x) && (k == "w" ? x.k == "w" : x.k != "w"),
    );
    if (n && data.length < 3) return "";
    if (n) total += (n * data.reduce((a, b) => a + b, 0)) / data.length;
  }
  return total
    ? "<small>按最近速度估算，剩余完整默写约 " +
        Math.ceil(total / 60) +
        " 分钟（不含看卡、填空和重练）。</small>"
    : "";
}
// The running page keeps its own release number until the user reloads.
const APP_VERSION = "2.7.0";
let appRegistration, updateMessage = "", updateBusy = false, reloadNeeded = false;
function paintVersion() {
  const available = reloadNeeded || !!appRegistration?.waiting;
  const chip = $("versionChip");
  if (chip) {
    chip.classList.toggle("available", available);
    chip.title = available ? "新版已就绪，点此查看" : "查看版本与更新";
    chip.setAttribute("aria-label", "当前版本 V" + APP_VERSION + "，" + chip.title);
  }
  const action = $("updateAction");
  if (!action) return;
  action.disabled = updateBusy || !!appRegistration?.installing;
  action.textContent = available ? "重启更新" : "检查更新";
  action.className = available ? "btn" : "outline";
  $("updateStatus").textContent = appRegistration?.installing
    ? "正在下载，可继续学习。"
    : updateMessage || (available ? "新版已就绪，重启后生效。" : "联网时自动检查更新。");
}

function workerVersion(worker) {
  return new Promise((resolve) => {
    const channel = new MessageChannel();
    const finish = (value) => {
      clearTimeout(timeout);
      channel.port1.close();
      resolve(value);
    };
    const timeout = setTimeout(() => finish(null), 4000);
    channel.port1.onmessage = e => finish(e.data);
    worker.postMessage("GET_VERSION", [channel.port2]);
  });
}

function watchInstall(worker) {
  if (!worker) return;
  updateMessage = "";
  paintVersion();
  worker.addEventListener("statechange", () => {
    if (worker.state === "redundant" && !appRegistration.waiting)
      updateMessage = "下载未完成，请联网后重试。";
    if (worker.state === "installed") updateMessage = "";
    paintVersion();
  });
}

workerReady.then(reg => {
  if (!reg) return;
  appRegistration = reg;
  reg.addEventListener("updatefound", () => watchInstall(reg.installing));
  watchInstall(reg.installing);
  navigator.serviceWorker.addEventListener("controllerchange", async () => {
    if (!navigator.serviceWorker.controller) return;
    const version = await workerVersion(navigator.serviceWorker.controller);
    reloadNeeded = !!version && version !== APP_VERSION;
    updateMessage = "";
    paintVersion();
  });
  paintVersion();
});

async function manageUpdate() {
  if (updateBusy) return;
  updateBusy = true;
  try {
    const reg = appRegistration;
    if (reloadNeeded || reg?.waiting) {
      save();
      if (storageFailed || dirty()) {
        updateMessage = "进度尚未保存，请先导出备份。";
        return;
      }
      if (cloudBusy) {
        updateMessage = "正在同步进度，请稍后重试。";
        return;
      }
      if (!localStorage.getItem(storeKey) && !confirm("本机未记住访问码，重启后需要重新输入。继续吗？")) return;
      if (reloadNeeded) return location.reload();
      updateMessage = "正在切换版本…";
      paintVersion();
      const next = reg.waiting;
      await new Promise((resolve, reject) => {
        const done = () => {
          clearTimeout(timeout);
          navigator.serviceWorker.removeEventListener("controllerchange", done);
          resolve();
        };
        const timeout = setTimeout(() => {
          navigator.serviceWorker.removeEventListener("controllerchange", done);
          reject(Error("activation"));
        }, 15000);
        navigator.serviceWorker.addEventListener("controllerchange", done);
        next.postMessage("SKIP_WAITING");
      });
      if (view === "set" && !$("dlg").open) return location.reload();
      reloadNeeded = true;
      updateMessage = "";
      return;
    }
    if (!navigator.onLine) {
      updateMessage = "当前离线，联网后可检查更新。";
      return;
    }
    if (!reg) {
      updateMessage = "更新服务尚未就绪，请稍后重试。";
      return;
    }
    updateMessage = "正在检查更新…";
    paintVersion();
    await reg.update();
    if (reg.installing || reg.waiting) {
      updateMessage = "";
      return;
    }
    const version = await workerVersion(reg.active);
    if (!version) throw Error("version");
    reloadNeeded = version !== APP_VERSION;
    updateMessage = reloadNeeded || reg.waiting ? "" : "已是最新版本";
  } catch {
    updateMessage = "更新未确认，请稍后重试。";
  } finally {
    updateBusy = false;
    paintVersion();
  }
}

function home() {
  let d = st.day,
    ts = tasks(),
    i = ts.findIndex((x) => x.run || x.done < x.total),
    all = daily(),
    other = Object.keys(st.runs).filter((k) => !ts.some((t) => t.k == k)),
    words=ts.find(t=>t.i==="book"||t.k==="priority"),
    translations=ts.find(t=>t.i==="lang");
  return `${!cloudCode ? '<div class="strip spread transfer"><span>在手机和电脑上接着学</span>' + B("连接个人进度", "syncInfo()", "outline") + "</div>" : ""}${dayTabs()}
<section class="hero">${art}<div class="label">${ic("leaf", 17)} 五天冲刺计划　/　DAY 0${d + 1}<button id="versionChip" onclick="go('set')">V${APP_VERSION}</button></div><h1>${titles[d]}</h1><p>${d===4 ? `${words.total} 个易错词组　·　${translations.total} 道历年题　·　${D.length} 题总测` : `${words.total} 个词组　·　${translations.total} 道翻译专项`}</p>
${B((i < 0 ? "查看学习统计" : ts[i].i==="lang" ? "翻译专项" : ts[i].run ? "继续学习" : ts[i].mode == "review" ? "开始复习" : ts[i].mode == "exam" ? "开始检验" : "开始学习") + "", i < 0 ? "go('stats')" : `launch(${i})`, "light")}</section>
<div class="grid"><section class="card"><div class="spread cardhead"><h2>今日任务</h2><small>${count(ts, (t) => !t.run && t.done == t.total)} / ${ts.length} 已完成</small></div>
${ts.map((t, j) => B(tile(t.i, t.style) + `<div class="grow"><b>${t.label}</b>${t.run ? " " + tag("继续") : ""}<small>${t.desc}</small></div><span class="small mut nowrap">${t.done} / ${t.total}</span>` + ic(!t.run && t.done == t.total ? "ok" : "next", 17), `launch(${j})`, "item")).join("")}
<div class="strip row small">${ic("bulb", 18)}${i < 0 ? "本日计划已完成。明天再来复测。" : due().length ? "先复习到期的内容，再开始今天的新任务。" : "完整默写后，隔天再答对一次就算稳定掌握。"}</div>${estimate(all)}</section>
<section class="card"><div class="spread"><h2>全书进度</h2>${goBtn("查看统计 " + ic("next", 14), "stats")}</div>${ring(D)}</section></div>
${other.length?`<details class="card older-runs"><summary>其他未完成练习（${other.length}）</summary>${other.map(k=>resumeRow(k)).join("")}</details>`:""}`;
}

const run = () => st.runs[rid],
  cur = (h) => D[h.q[0]],
  progress = (h) =>
    h.pos +
    (h.phase == "full" || (h.mode == "gap" && h.phase == "gap")
      ? h.group.length - h.q.length
      : 0),
  phaseName = {
    see: "学习卡片",
    gap: "重点填空",
    full: "闭卷默写",
    exam: "模拟考试",
    report: "本轮结果",
  },
  runTitle = (h) =>
    h.name +
    " · " +
    (h.phase == "report" ? "查看结果" : progress(h) + " / " + h.all.length);
function resumeRow(k) {
  return `<div class="spread strip" style="margin-bottom:14px"><b class="small">${esc(runTitle(st.runs[k]))}</b><div class="row">${B("继续 " + ic("next", 15), `resume('${k}')`, "plain")}${B(ic("close", 16), `drop('${k}')`, "sq", 'title="结束这轮练习"')}</div></div>`;
}
function stopStudy() {
  if (confirm("结束本轮？已记录的学习情况会保留，未交卷的作答会丢失。")) {
    delete st.runs[rid];
    go("home");
  }
}
function drop(k) {
  if (
    confirm("结束这轮练习？已记录的学习情况会保留，未交卷的考试作答将丢失。")
  ) {
    delete st.runs[k];
    draw();
  }
}
function resume(k) {
  rid = k;
  go("run");
}
function start(k, xs, mode) {
  if (st.runs[k]) return resume(k);
  if (!xs.length) return toast("当前没有需要练习的条目");
  let name =
    {
      full: "全书总测",
      quick: "随机抽测",
      weak: "薄弱项强化",
      past: "Day 5 · 翻译专项",
      priority: "原文易错清单",
      review: "到期复习",
      custom: "自主练习",
      pair: "易混词辨析",
    }[k] ||
    ("Day " +
      (st.day + 1) +
      " · " +
      ({ w: "词组背诵", s: "翻译专项", t: "翻译专项", m: "综合检验" }[k[0]] ||
        "练习"));
  let h = {
    name,
    all: mode == "learn" ? xs : shuffle(xs),
    mode,
    pos: 0,
    log: [],
    picks: {},
    bad: [],
    passed: [],
    draft: "",
    day: st.day,
  };
  st.runs[k] = h;
  prepare(h);
  resume(k);
}
function prepare(h) {
  h.gn = (h.gn || 0) + 1;
  let exam = h.mode == "exam",
    size = exam ? h.all.length : D[h.all[h.pos]].k == "w" ? st.group : 3;
  h.group = h.all.slice(h.pos, h.pos + size);
  h.phase = exam
    ? "exam"
    : h.mode == "learn"
      ? "see"
      : h.mode == "gap"
        ? "gap"
        : "full";
  h.q = [...h.group];
  h.seen = 0;
  clearStep(h);
}
function clearStep(h) {
  h.since = Date.now();
  h.style=(h.phase==='full'&&cur(h)?.k==='w')?(st.prefs.mode==='rotate'?['write','say','listen'][Object.values(st.book2.events).filter(e=>e.kind==='grade'&&!e.o.gap).length%3]:st.prefs.mode||'write'):'write';
  h.reveal = false;
  h.feedback = null;
  h.hint = 0;
  h.draft = "";
  delete h.fields; delete h.activeField;
  h.unsure = false;
}
function reveal() {
  run().reveal = true;
  draw(false);
}
function rate(b) {
  let h = run(),
    x = cur(h),
    z = (st.rec[x.id] ??= {});
  logAction("see",{id:x.id,weak:b})
  applySee(z,b,now())
  h.q.shift();
  clearStep(h);
  if (!h.q.length) {
    h.phase = "gap";
    h.q = shuffle(h.group);
    clearStep(h)
  }
  draw();
}
function applySee(z,b,day){
  if (!z.l || b) {
    z.l = b ? 1 : 2;
    z.due = day + 1;
  }
  if(!z.last)z.last=day
  if (b) {
    z.err = (z.err || 0) + 1;
    z.type = "记忆模糊";
    z.last = day;
    z.input = "看卡时不熟";
    z.goal = "";
    z.date = day;
    z.streak = 0;
    z.passed = false;
  }
}
const tokens = (s) =>
    s
      .toLowerCase()
      .normalize("NFKC")
      .replace(/[’‘]/g, "'")
      .replace(/[‐‑]/g, "-")
      .match(/[a-z0-9]+(?:[-'][a-z0-9]+)*/g) || [],
  norm = (s) => tokens(s).join(" "),
  focus = (x) =>
    x.k == "w"
      ? [g(x)]
      : sentenceTargets(x),
  target = (x, gap) => (gap ? focus(x).join(" ") : a(x));
function right(x, input, gap = false, exam = false) {
  let n = norm(input);
  if(n&&cleanWord(input)===cleanWord(target(x,gap)))return true;
  if (!n) return false;
  if(!st.edit[x.id]&&x.k==='w'&&((x.id===2&&(gap?n==="scan":n==="dxa scan"))||(x.id===16&&cleanWord(input)===(gap?'followup':'a 10 year followup study'))))return true;
  if (n === norm(target(x, gap))) return true;
  if (st.edit[x.id]) return false;
  if (gap && x.k == "w")
    return (
      { 77: ["dietitian"], 183: ["care as usual"], 123: ["analgesic"] }[x.id] ||
      []
    ).includes(n);
  return (
    (!gap && x.alt && (x.k == "w" || (st.flex && !exam)) && cleanWord(input)==cleanWord(x.alt)) ||
    false
  );
}
function compare(input, goal) {
  let u = tokens(input),
    v = tokens(goal),
    m = u.length,
    n = v.length,
    L = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0)),
    out = [],
    miss = 0,
    extra = 0;
  for (let i = m - 1; i >= 0; i--)
    for (let j = n - 1; j >= 0; j--)
      L[i][j] =
        u[i] == v[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  let i = 0,
    j = 0;
  while (i < m || j < n) {
    if (i < m && j < n && u[i] == v[j]) {
      out.push(esc(u[i++]));
      j++;
    } else if (i < m && (j == n || L[i + 1][j] >= L[i][j + 1])) {
      out.push("<del>" + esc(u[i++]) + "</del>");
      extra++;
    } else {
      out.push("<ins>" + esc(v[j++]) + "</ins>");
      miss++;
    }
  }
  return {
    html: `<div class="diff en">${out.join(" ")}</div><small>红色为多写或写错，绿色为应补内容</small>`,
    type: !m
      ? "未想起"
      : !extra
        ? "遗漏"
        : !miss
          ? "多写"
          : u.slice().sort().join() == v.slice().sort().join()
            ? "语序"
            : miss == 1 && extra == 1
              ? "拼写或用词"
              : "搭配或句式",
  };
}
function record(x, o) {
  logAction('grade',{id:x.id,o})
  gradeRecord(st.rec[x.id]??={},o,now())
}
function gradeRecord(z,o,day){
  const success = o.ok && !o.hint && !o.self;
  z.last = day;
  z.tries = (z.tries || 0) + 1;
  if (!success) {
    z.l = o.ok ? 2 : 1;
    z.err = (z.err || 0) + 1;
    z.streak = 0;
    z.passed = false;
    z.type = o.hint ? "提示或犹豫" : wordRows(o).find(t=>t.type)?.type||compare(o.input, o.goal).type;
    z.input = o.input || "未作答";
    z.goal = o.goal;
    z.date = day;
    z.due = day + 1;
  } else if (o.gap) {
    if (!z.l || z.l < 3) {
      z.l = 2;
      z.due = day + 1;
    }
  } else {
    if (z.win != day || !z.streak) z.streak = (z.streak || 0) + 1;
    z.win = day;
    z.passed = true;
    z.l = z.streak > 1 ? 4 : 3;
    z.due = day + (z.streak >= 3 ? 7 : z.streak == 2 ? 3 : 1);
  }
}
function answer(skip = false) {
  let h = run(),
    x = cur(h);
  if (!x || h.feedback || h.phase == "see") return;
  const fields = h.phase==="gap" && x.k!=="w" ? focus(x).map((goal,i)=>{
    const input=skip?"":$("gap"+i).value.trim()
    return {input,goal,ok:!!tokens(input).length&&cleanWord(input)===cleanWord(goal)}
  }) : null
  let input = fields ? fields.map(f=>f.input).join(" ").trim() : skip ? "" : $("ans").value.trim();
  if (!input && !skip) return toast("请输入英文，或选择「想不起来」");
  if (h.phase == "exam") {
    h.picks[x.id] = input;
    h.q.shift();
    h.pos++;
    h.draft = "";
    if (!h.q.length) return finishExam();
    return draw();
  }
  let gap = h.phase == "gap",
    o = {
      id: x.id,
      input,
      gap,
      goal: target(x, gap),
      style:h.style||"write", level:h.hint||0, hint: !!h.hint || h.unsure,
      ...(fields?{fields}:{}),
      ok: fields ? fields.every(f=>f.ok) : !!right(x, input, gap),
    };
  if (!gap && h.since) {
    let t = (Date.now() - h.since) / 1000;
    if (t > 1 && t < 300) {
      let time = (st.times ??= {});
      let arr = (time[x.k == "w" ? "w" : "s"] ??= []);
      arr.push(t);
      if (arr.length > 50) arr.shift();
    }
  }
  h.feedback = o;
  h.draft = input;
  draw(false);
  $("advance").focus({ preventScroll: true });
  const focusFeedback=document.querySelector('.sentence-pair,.slot-review,.repairs')||$('advance')
  focusFeedback.scrollIntoView({block:o.ok?'nearest':'start'});
}
function advance(self = false, immediate = false) {
  let h = run(),
    o = h.feedback;
  if (!o) return;
  if (self) {
    o.ok = true;
    o.self = true;
  }
  record(D[o.id], o);
  h.log.push(o);
  h.q.shift();
  if (!o.ok || o.hint) {
    if (!h.bad.includes(o.id)) h.bad.push(o.id);
    h.q.splice(immediate ? 0 : Math.min(3, h.q.length), 0, o.id);
  }
  clearStep(h);
  if(immediate&&o.style)h.style=o.style
  if (!h.q.length) {
    if (h.phase == "gap" && h.mode == "learn") {
      h.phase = "full";
      h.q = shuffle(h.group);
    } else {
      h.pos += h.group.length;
      if (h.pos >= h.all.length) return finish();
      prepare(h);
    }
  }
  draw();
}
function finishExam() {
  let h = run();
  h.log = h.all.map((id) => {
    let x = D[id],
      input = h.picks[id] || "",
      o = { id, input, goal: a(x), ok: !!right(x, input, false, true) };
    record(x, o);
    if (!o.ok) h.bad.push(id);
    return o;
  });
  finish();
}
function finish() {
  let h = run();
  h.phase = "report";
  st.done[rid] = now();planSync(150);
  let seen = new Set(),
    rows = h.log.filter((o) => {
      if ((o.gap && h.mode == "learn") || seen.has(o.id)) return false;
      seen.add(o.id);
      return true;
    });
  h.score = count(rows, (o) => o.ok && !o.hint);
  h.total = rows.length;
  st.history.unshift({
    name: h.name,
    n: h.total,
    s: h.score,
    d: now(),
    time: Date.now(),
    bad: h.bad,
  });
  logAction("history",{row:st.history[0]});
  draw();
}
function exitRun() {
  let h = run(),
    page =
      h.mode == "exam" && !rid.startsWith("mix") && rid != "full"
        ? "pen"
        : "home";
  delete st.runs[rid];
  go(page);
}
function redo() {
  let xs = run().bad;
  delete st.runs[rid];
  start("retry" + Date.now(), xs, "test");
}
function correction(o) {
  let x = D[o.id];
  return `<details><summary class="spread"><span>${esc(x.c)}</span>${tag(o.hint ? "用过提示" : o.ok ? "正确" : "答错", o.ok && !o.hint ? "" : "rose")}</summary><div class="stack">${!o.ok&&x.k!=="w"&&!o.gap?"":`<p>你的作答　${esc(o.input || "未作答")}</p>`}${reviewFeedback(o,x)}</div></details>`;
}
function report(h) {
  return `<div class="study stack"><div class="card center stack"><small>${esc(h.name)}　·　本轮完成</small><div class="big en">${h.score} / ${h.total}</div><p>${h.mode == "exam" ? "闭卷成绩" : h.mode == "gap" ? "填空首次独立答对" : "首次独立默写答对"}　${Math.round((100 * h.score) / h.total)}%　·　${h.bad.length} 项需巩固</p>${(100 * h.score) / h.total < st.pass ? '<div class="notice">低于设定的 ' + st.pass + "% 目标，建议再练本轮错题。</div>" : ""}<div class="tools" style="justify-content:center">${B("返回工作台", "exitRun()", "btn")}${h.bad.length ? B("重练薄弱项", "redo()", "outline") : ""}</div></div><div class="card"><h2 class="cardhead">逐题回顾</h2>${h.log
    .slice()
    .sort((a, b) => (a.ok && !a.hint ? 1 : 0) - (b.ok && !b.hint ? 1 : 0))
    .map(correction)
    .join("")}</div></div>`;
}

// Explicit r is a display convention. Sound recordings and the source transcriptions stay separate.
function readableIPA(s){
 return st.prefs?.phonetics==="hook"?s:s.replaceAll("ɚ","ər").replaceAll("ɝ","ɜr")
}
function transcribe(w){
 const raw=w==="worldwide"?"ˈwɝldwaɪd":Object.hasOwn(IPA,w)?IPA[w]:""
 return readableIPA(raw)
}
const IPA = material.IPA,
  meaning = material.meaning,
  clips = material.clips;
const speaker = `<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3ZM16 8a6 6 0 010 8M19 5a10 10 0 010 14"/></svg>`;
let playing = null;
function stopVoice() {
  const p = playing;
  if (!p) return;
  playing = null;
  p.el.classList.remove("playing");
  p.el.setAttribute("aria-pressed", "false");
  if (p.audio) {
    p.audio.pause();
    p.audio.removeAttribute("src");
    p.audio.load();
  }
  if (p.tts) window.speechSynthesis?.cancel();
}
function speak(el) {
  const s = el.dataset.sound,
    rate = Number(el.dataset.speed) || 1,
    again = playing?.el === el;
  stopVoice();
  if (again) return;
  const p = (playing = { el });
  el.classList.add("playing");
  el.setAttribute("aria-pressed", "true");
  function end() {
    if (playing === p) stopVoice();
  }
  function fallback() {
    if (playing !== p || p.tts) return;
    const synth = window.speechSynthesis;
    if (!synth) {
      end();
      return toast("当前浏览器无法朗读这条内容。");
    }
    const u = (p.tts = new SpeechSynthesisUtterance(s));
    u.lang = "en-US";
    u.rate = rate * 0.91;
    const voice = synth
      .getVoices()
      .find(
        (v) =>
          v.localService && v.lang.toLowerCase().replace("_", "-") == "en-us",
      );
    if (voice) u.voice = voice;
    u.onend = end;
    u.onerror = () => {
      if (playing === p) {
        end();
        toast("无法播放，请检查浏览器音频权限。");
      }
    };
    synth.speak(u);
  }
  let key = Object.hasOwn(clips, s) ? s : s.toLowerCase();
  if (!Object.hasOwn(clips, key)) return fallback();
  if (!voiceData) {
    loadSpeech()
      .then(() => {
        if (playing === p && !p.tts) {
          stopVoice();
          speak(el);
        }
      })
      .catch(fallback);
    const waitForVoice=setTimeout(()=>{if(playing===p&&!voiceData)fallback()},1500);
    toast("语音包下载中，等待时可用系统朗读。");
    return;
  }
  const au = (p.audio = new Audio(
    "data:audio/mpeg;base64," + voiceData[clips[key]],
  ));
  au.preservesPitch = true;
  au.defaultPlaybackRate = rate;
  au.playbackRate = rate;
  au.onended = end;
  au.onerror = fallback;
  au.play().catch(fallback);
}
document.addEventListener(
  "click",
  (ev) => {
    let b = ev.target.closest("button[data-sound]");
    if (b) {
      speak(b);
      b.blur();
    }
  },
  true,
);
document.addEventListener(
  "toggle",
  (e) => {
    if (
      e.target.tagName == "DETAILS" &&
      !e.target.open &&
      playing &&
      e.target.contains(playing.el)
    )
      stopVoice();
  },
  true,
);
window.addEventListener("pagehide", stopVoice);
const soundButton = (s, label, css = "", speed = 1, title = "播放") =>
  `<button type="button" data-speed="${speed}" data-sound="${esc(s)}" class="sound ${css}" aria-pressed="false" aria-label="${title} ${esc(s)}" title="${title} ${esc(s)}">${speaker}${label}</button>`;
// Use the actual sentence as the key so alternate versions use their own glosses.
const sentenceReadings=new Map(D.filter(x=>x.gloss).map(x=>[x.a,x]))
function pronunciation(x, txt = a(x), compact = false) {
  const reading=sentenceReadings.get(txt)

  let multi = x.k != "w",
    parts =
      txt
        .replace(/[’‘]/g, "'")
        .replace(/[‐‑]/g, "-")
        .match(/[A-Za-z0-9]+(?:[-'][A-Za-z0-9]+)*/g) || [];
  let each = parts
    .map((w,i) => {
      let k = w.toLowerCase(),
        ip = transcribe(k),
        label = k==="patients" && /patients['’](?![a-z])/i.test(txt) ? w+"'" : w,
        cn = reading?.gloss[i] || (Object.hasOwn(meaning,k) ? meaning[k] : "");
      return soundButton(
        k,
        `<span class="spoken"><b lang="en">${esc(label)}</b><span class="ipa" lang="en">${ip ? "/" + esc(ip) + "/" : "自定义词"}</span>${cn?'<span class="interpret" lang="zh-CN">'+esc(cn)+'</span>':""}</span>`,
        "single",
        1,
        "单词发音",
      );
    })
    .join("");
  let buttons = `<div class="tools listen">${soundButton(txt, multi ? "听整句" : "听词组", "normal", 1, "正常朗读")}${soundButton(txt, "慢速", "slow", 0.75, "慢速朗读")}<span class="accent">美式英语</span></div>`;
  if(!multi&&!compact&&!st.edit[x.id])return `<div class="voice">${buttons}<div class="tools">${parts.filter(w=>!material.hooks[w.toLowerCase()]).map(w=>soundButton(w,esc(w+' · '+(meaning[w.toLowerCase()]||'')+' /'+transcribe(w.toLowerCase())+'/'),'single')).join('')}</div></div>`
  return `<div class="voice">${buttons}${multi || compact ? '<details class="perword"><summary>逐词音标、释义与点读</summary>' : ""}<div class="segments">${each}</div>${multi || compact ? "</details>" : ""}</div>`;
}
function memo(x) {
  let personal = st.memos?.[x.id];
  if(x.k==='w')return `${wordCards(x)}<div class="spread wrap"><small>${esc(personal||'')}</small>${!$('dlg').open?B("词组联想",`memoEdit(${x.id})`,"plain small"):''}</div>`
  const hasTargets=tokens(a(x)).some(w=>targetWord(w))
  return `${hasTargets?'<details><summary class="green small">句中目标词 · 点读与记忆</summary>'+wordCards(x)+'</details>':''}<section class="hint recall"><div class="spread"><div class="row small">${ic("bulb", 17)}<b>${"句意提示"}</b></div>${!$("dlg").open ? B(personal ? "修改联想" : "＋ 我的联想", `memoEdit(${x.id})`, "plain small") : ""}</div><div>${esc(x.m)}</div>${personal ? '<div class="mine"><b>我的联想　</b>' + esc(personal) + "</div>" : ""}</section>`;
}
function memoEdit(id) {
  stopVoice();
  const x = D[id];
  modal(
    "我的联想",
    `<div class="stack"><div><div class="en">${esc(a(x))}</div>${esc(x.c)}</div><p>从中文想到一段情景，再用这段情景提示拼写或读音。留空保存可移除自己的联想。</p><textarea id="mine" rows="4" maxlength="450" placeholder="写一句自己一看就想得起来的话…">${esc(st.memos?.[id] || "")}</textarea>${B("保存联想", `memoSave(${id})`, "btn")}</div>`,
  );
  $("mine").focus();
}
function memoSave(id) {
  let t = $("mine").value.trim();
  st.memos ??= {};
  if (t) st.memos[id] = t;
  else delete st.memos[id];
  $("dlg").close();
  save();
  document
    .querySelectorAll('[data-memo="' + id + '"]')
    .forEach((n) => (n.innerHTML = memo(D[id])));
  toast(t ? "联想已保存" : "已移除个人联想");
}
$("dlg").addEventListener("close", stopVoice);

function context(x) {
  if (!x.ctx) return "";
  return (
    '<details><summary class="green small">查看相关例句　›</summary>' +
    x.ctx
      .map((i) => {
        let y = D[i];
        return (
          '<div class="en">' +
          marked(y) +
          '</div><p class="small">' +
          esc(y.c) +
          "</p>" +
          pronunciation(y)
        );
      })
      .join("") +
    "</details>"
  );
}
function notes(x) {
  return `${x.annotation?`<p class="small">原文旁注　${esc(x.annotation)}</p>`:""}${pronunciation(x)}<div data-memo="${x.id}">${memo(x)}</div>${context(x)}${x.alt ? `<p class="small">${x.k == "w" ? "也接受" : "另一版本"}　${esc(x.alt)}</p>${pronunciation(x, x.alt, true)}` : ""}${x.n ? `<div class="notice">原文校对　${esc(x.n)}</div>` : ""}${st.edit[x.id] ? `<small>已自定义 · 初始答案　${esc(x.a)}</small>` : ""}`;
}
function marked(x, hide = false) {
  let str = esc(x.k == "w" && hide ? x.q : a(x));
  if (x.k == "w" && hide)
    return str.replace("___", '<span class="green">________</span>');
  for (let t of focus(x))
    str = str.replace(
      esc(t),
      hide ? ' <b class="green">________</b> ' : `<mark>${esc(t)}</mark>`,
    );
  return str;
}
function chunks(x) {
  const text=a(x)
  const groups=sentenceReadings.get(text)?.groups||[text]
  return `<div class="chunks en">${groups.map(group=>"<span>"+esc(group)+"</span>").join(" ")}</div>`
}
function star(id) {
  st.star[id] = !st.star[id];
  save();
  if (view == "run") draw(false);
  else if (view == "star") list();
  else {
    let btn = $("fav" + id);
    if (btn) btn.outerHTML = starBtn(D[id]);
    toast(st.star[id] ? "已加入重点收藏" : "已取消收藏");
  }
}
const starBtn = (x) =>
  B(
    ic("star", 18) + (st.star[x.id] ? "已收藏" : "收藏"),
    `star(${x.id})`,
    "small " + (st.star[x.id] ? "amber" : ""),
    'id="fav' + x.id + '"',
  );
function growField(el){
  el.style.height="auto"
  el.style.height=el.scrollHeight+"px"
}
function saveFields(){
  const h=run()
  h.fields=Array.from(document.querySelectorAll(".gap-input"),el=>({input:el.value}))
  h.draft=h.fields.map(f=>f.input).join(" ")
  save()
}
function sentenceTargets(x){
  const text=a(x),hits=[]
  for(const goal of x.focus){
    const start=text.indexOf(goal)
    if(start>=0&&!hits.some(h=>h.start<start+goal.length&&h.start+h.goal.length>start)) hits.push({goal,start})
  }
  return hits.length?hits.sort((a,b)=>a.start-b.start).map(h=>h.goal):[text.trim().split(/\s+/).slice(0,2).join(" ")]
}
function sentenceFields(h,x) {
  const text=a(x), goals=focus(x)
  const old=h.feedback?.fields||h.fields
  let offset=0
  const html=goals.map((g,i)=>{
    const start=text.indexOf(g,offset)
    if(start<0)throw Error("gap order")
    const before=text.slice(offset,start)
    offset=start+g.length
    const f=h.feedback?.fields?.[i]
    const val=old?.[i]?.input??(i===0?h.draft:"")
    return esc(before)+`<label class="gap-field ${f?f.ok?"slot-ok":"slot-bad":""}"><span>${i+1}${f?f.ok?" ✓":" ×":""}</span><textarea rows="1" class="gap-input" id="gap${i}" data-index="${i}" aria-label="第 ${i+1} 空" enterkeyhint="${i===goals.length-1?'done':'next'}" maxlength="500" lang="en" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" onfocus="run().activeField=${i}" oninput="growField(this);saveFields()" ${h.feedback?"readonly":""}>${esc(val)}</textarea></label>`
  }).join("")+esc(text.slice(offset))
  return `<div class="gap-prompt"><small>共 ${goals.length} 空 · 每空写完整内容${goals.length>1?"，回车进入下一空":""}</small><div class="en">${html}</div></div>`
}
function study() {
  let h = run();
  if (h.phase == "report") return report(h);
  let x = cur(h),
    see = h.phase == "see",
    exam = h.phase == "exam",
    gap = h.phase == "gap",
    o = h.feedback,
    goal = target(x, gap),
    p = progress(h),
    sentence = x.k != "w",
    total = h.all.length;
  let pilotMode=x.k==="w"&&!exam;
  let detail = see&&h.reveal&&`<div class="stack">${sentence ? chunks(x) : ""}${notes(x)}</div>`;
  return `<div class="study stack"><div class="spread">${B(ic("back", 16) + " 暂停并返回", "go('home')", "plain")}<small>${esc(h.name)}　${exam ? "已答" : "已完成"} ${p} / ${total}</small></div>${bar(p, total)}
 <section class="card stack"><div class="spread wrap"><div class="tools">${tag(kind[x.k])}${tag(phaseName[h.phase], "blue")}${!exam && x.red ? tag("原文易错", "rose") : ""}${!exam && (o || h.reveal) ? sourceBtn(x) : "<small>p. " + x.p + "</small>"}</div>${exam ? "" : starBtn(x)}</div>
 ${
   exam
     ? ""
     : `<div class="spread"><small>第 ${h.gn} 组 · 余 ${h.q.length} 题</small><div class="pips">${h.group
         .slice(0, 12)
         .map(
           (id) =>
             `<i class="${id == x.id ? "now" : h.q.includes(id) ? "" : "on"}"></i>`,
         )
         .join("")}</div></div>`
 }
 ${pilotMode?pilotPrompt(h,x):`<div class="prompt ${sentence ? "" : "center"}">${esc(x.c)}${x.clue ? '<div class="small mut">' + esc(x.clue.replace("含 medical 的三词短语", "原题为三词短语")) + "</div>" : ""}</div>`}
 ${
   see
     ? !h.reveal
       ? `<div class="center stack"><p>先试着回忆英文</p>${pilotMode?hintUI(h,a(x))+hintBtn(h):""}${B("显示答案　Space", "reveal()", "btn")}</div>`
       : `<div class="en ${sentence ? "" : "big center"}">${marked(x)}</div>${detail}<div class="spread">${B("还不熟", "rate(true)", "outline")}${B("记住了 " + "", "rate(false)", "btn")}</div>`
     : `
 ${o&&!o.ok&&sentence&&!gap ? "" : gap && sentence ? sentenceFields(h,x) : ` ${gap ? `<div class="en">${marked(x, true)}</div>` : ""}
 <div><div class="spread cardhead"><small>${gap ? "仅填写空缺部分" : sentence ? "默写完整英文句子" : "默写完整英文词组"}</small><span class="kbd">Enter ↵ ${o ? (!gap&&(!o.ok||o.hint)?'重写':'继续') : '提交'}</span></div>
 <textarea class="answer" id="ans" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="1000" rows="${sentence && !gap ? 4 : 2}" placeholder="输入英文…" ${o ? "readonly" : ""} oninput="run().draft=this.value;save()">${esc(h.draft)}</textarea></div>`}
 ${
   o
     ? `<div class="row"><h2 class="${o.ok && !o.hint ? "green" : "red"}">${o.ok ? (o.hint ? "答对了，再独立试一次" : "回答正确") : "再练一次"}</h2>${o.ok && !o.hint ? "" : tag("本轮重测", "amber")}</div>
 ${reviewFeedback(o,x)}
 <div class="spread wrap">${!o.ok && st.flex && sentence && !gap ? B("已核对，译意正确", "advance(true)", "outline") : "<small>确认后记录本题</small>"}${!gap&&(!o.ok||o.hint)?B("稍后再练","advance()","plain small")+B(sentence?"重写整句":"重写完整词组","advance(false,true)","btn",'id="advance"'):B("继续", "advance()", "btn", 'id="advance"')}</div>`
     : `
 ${
   hintUI(h,goal)
 }
 <div class="spread wrap"><div class="tools">${exam ? "" : hintBtn(h) + B("没把握", "run().unsure=!run().unsure;draw(false)", h.unsure ? "active" : "")}${B("想不起来", "answer(true)", "mut")}</div>${B(exam && h.q.length == 1 ? "提交试卷" : "提交 " + "", "answer()", "btn")}</div>`
 }`
 }</section>
 ${exam ? '<small class="center">考试中不提供提示，最后一题提交后统一判分。可暂停续考。</small>' : `<div class="center small mut">${h.mode == "learn" ? "看卡记忆　→　重点填空　→　完整默写" : "无提示答对后，将按实际日期安排复习。"}</div>`}<div class="center">${B("结束本轮", "stopStudy()", "mut small")}</div></div>`;
}

document.addEventListener("keydown", (e) => {
  if (
    view != "run" ||
    $("dlg").open ||
    e.isComposing ||
    e.repeat ||
    e.shiftKey ||
    !run() ||
    run().phase == "report"
  )
    return;
  let h = run();
  if (e.target.tagName == "BUTTON") return;
  if (e.key == " " && h.phase == "see" && !h.reveal) {
    e.preventDefault();
    reveal();
  }
  if (e.key == "Enter") {
    e.preventDefault();
    if(e.target.classList.contains("gap-input")&&!h.feedback){
      const next=$("gap"+(Number(e.target.dataset.index)+1))
      if(next){next.focus();return}
    }
    if (h.phase == "see") h.reveal ? rate(false) : reveal();
    else if (h.feedback) $('advance').click();
    else answer();
  }
});

const opts = (ls, val) =>
    ls
      .map(
        ([k, n]) =>
          `<option value="${k}" ${String(val) == String(k) ? "selected" : ""}>${n}</option>`,
      )
      .join(""),
  empty = (h, s) => `<div class="card empty"><h2>${h}</h2><p>${s}</p></div>`;
const pairs = [
  [145, 146],
  [109, 110],
  [174, 176, 171],
  [223, 224, 199],
  [3, 81],
  [42, 37],
  [98, 211],
  [119, 118],
  [34, 151],
  [90, 25],
  [221, 177],
  [238, 239],
];
function filtered() {
  const xs=(listDay<0 ? D : pools[listDay]).filter(
    (x) =>
      ({
        book: x.k == "w",
        lang: isTranslation(x),
        wrong: !!r(x).err,
        star: st.star[x.id],
      })[view] &&
      (!filt ||
        {
          red: x.red,
          note: x.n,
          hi: x.hi,
          weak: lv(x) < 3,
          again: r(x).err >= 2,
          pair: pairs.flat().includes(x.id),
          due: r(x).due <= now(),
          s: x.k == "s",
          t: x.k == "t",
          e: x.k == "e",
        }[filt] ||
        filt == r(x).type) &&
      (!query ||
        [x.c, x.q, a(x), x.k==='w'?tokens(a(x)).map(w=>[st.wordNotes[w],...(material.hooks[w]||[])]).flat().join(' '):x.m, x.n, x.alt, st.memos?.[x.id]]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase())),
  );
  return view==="lang" ? xs.sort(sentenceOrder) : xs
}
function library() {
  let fs = [
    ["", "全部条目"],
    ["weak", "尚未独立答对"],
    ["note", "原文校对"],
    ["due", "到期复习"],
  ];
  if (view == "book")
    fs.push(["red", "易错清单"], ["pair", "易混词"], ["hi", "原文重点"]);
  if (view == "lang") fs.push(["hi","原文重点"],["s", "例句"], ["t", "文章翻译"], ["e", "2023 秋"]);
  if (view == "wrong")
    fs.push(
      ["again", "反复出错"],
      ...[...new Set(D.map((x) => r(x).type).filter(Boolean))].map((t) => [
        t,
        t,
      ]),
    );
  const dailyView=["book","lang"].includes(view)
  const scopes=dailyView ? [[st.day,"当天列表"],[-1,"全书列表"]] :
    [[-1,"全书"],...days.map((_,i)=>[i,"Day "+(i+1)])]
  return `${dailyView?dayTabs():""}<div class="stack">
  ${view==="lang"?translationSection():view==="book"?`<div class="spread wrap"><h2>Day ${st.day+1} · ${st.day===4?"易错词组":"词组背诵"}</h2>${B("医学词根","rootShelf()","outline")}</div>`:""}
  ${st.runs.custom ? resumeRow("custom") : ""}
  <div class="tools"><input placeholder="搜索中文、英文或记忆提示" aria-label="搜索" class="grow" value="${esc(query)}" oninput="query=this.value.trim();window.list()"><select aria-label="列表范围" onchange="listDay=+this.value;list()">${opts(scopes,listDay)}</select><select aria-label="筛选" onchange="filt=this.value;list()">${opts(fs,filt)}</select></div><div id="results" class="stack">${results()}</div></div>`;
}
function list() {
  stopVoice();
  $("results").innerHTML = results();
}
function translationSection(){
  const t=translationTask(), h=t.run
  const label=h ? h.phase==="report" ? "查看本轮结果" : "继续分组练习" : t.done===t.total ? "重新分组练习" : "分组练习"
  const note=st.day===4 ? "历年题复测 · 每组最多 3 句" : translationBreakdown(t.xs)
  return `<section class="card stack translation-plan">
  <div class="spread wrap"><h2>Day ${st.day+1} · 翻译专项</h2><small>${st.day===4?"已完成":"独立答对"} ${t.done} / ${t.total}</small></div>
  ${bar(t.done,t.total)}<div class="spread wrap"><span class="small">${note}</span>${B(label,"startTask(translationTask())","btn")}</div>
  </section>`
}
function results() {
  let xs = filtered(); if(view==="wrong")xs.sort((a,b)=>(r(b).date||0)-(r(a).date||0)||(r(b).err||0)-(r(a).err||0));
  if (!xs.length)
    return empty(
      view == "wrong" && !query && !filt ? "还没有错题" : "没有符合条件的条目",
      view == "star"
        ? "点击题目旁的星标即可收藏。"
        : view == "wrong"
          ? "答错、使用提示或选择没把握后，题目会自动收录。"
          : "试试切换列表范围或清空搜索。",
    );
  return `<div class="spread wrap"><small>${listDay<0?"全书":"Day "+(listDay+1)} · 共 ${xs.length} 项　·　展开查看答案和记忆提示</small><div class="tools">${st.runs.custom ? "" : B("填空练习", "start('custom',ids(filtered()),'gap')", "outline") + B("闭卷默写", "start('custom',ids(filtered()),'test')", "btn")}</div></div>
<div class="card entries">${xs
    .map(
      (
        x,
      ) => `<details><summary class="spread"><div class="entrycn"><div class="tools"><span class="unit">原文 p. ${x.p}</span>${x.red ? tag("易错", "rose") : ""}${x.hi ? tag("重点", "amber") : ""}${x.n ? tag("校对", "amber") : ""}${x.hi ? ' <span class="dot" style="background:#e6b344" title="原文重点"></span>' : ""}${view==="lang" ? tag(kind[x.k],x.k==="s"?"blue":x.k==="e"?"amber":"") : x.k==="e"?tag("2023 秋"):""}${st.star[x.id] ? ic("star", 15) : ""}</div>${esc(x.c)}</div><div class="row">${view == "wrong" ? tag(r(x).err + " 次", "rose") : state(x)}${ic("next", 16)}</div></summary><div class="stack">${x.q ? `<div class="mut">${esc(x.q)}</div>` : ""}<div class="en">${marked(x)}</div>${x.k == "w" ? "" : chunks(x)}${notes(x)}
${r(x).err ? `<div class="notice">最近一次薄弱项　${esc(r(x).type)} · ${fmt(r(x).date || r(x).last)}<br>${esc(r(x).input)}${r(x).goal ? "<br>目标　" + esc(r(x).goal) : ""}</div>` : ""}
<div class="spread wrap"><small>${r(x).last ? "上次 " + fmt(r(x).last) + "　复习 " + fmt(r(x).due) : "尚未练习"}</small><div class="tools">${sourceBtn(x)}${starBtn(x)}${B("校对答案", `edit(${x.id})`, "small")}${startBtn("练这一题", "one" + x.id, [x], "learn", "outline")}</div></div></div></details>`,
    )
    .join("")}</div>`;
}
function edit(i) {
  let x = D[i];
  if (
    Object.values(st.runs).some((h) => h.all.includes(i) && h.phase != "report")
  )
    return toast("该题正在练习中，请先完成或结束对应练习。");
  modal(
    "校对答案",
    `<div class="stack"><p>${esc(x.c)}　·　p. ${x.p}</p><div>初始答案　${esc(x.a)}</div>${notes(x)}<label>完整英文<textarea id="ea" maxlength="950" rows="4">${esc(a(x))}</textarea></label>${x.q ? `<label>填空答案　${esc(x.q)}<input id="eg" maxlength="150" class="wide" value="${esc(g(x))}"></label>` : ""}<small>自定义后仅按新答案判分，学习状态将重置，保留历史错误。</small><div class="spread">${B("恢复初始", `edited(${i},true)`, "outline")}${B("保存修改", `edited(${i})`, "btn")}</div></div>`,
  );
}
function edited(i, reset = false) {
  let v = $("ea").value.trim(),
    b = $("eg")?.value.trim();
  if (reset) delete st.edit[i];
  else if (!norm(v) || (D[i].q && (!norm(b) || !norm(v).includes(norm(b)))))
    return alert("请填写完整答案，并确保其中包含填空答案。");
  else st.edit[i] = { a: v, g: b };
  let z = st.rec[i];
  if (z) {
    z.l = 1;
    z.streak = 0;
    z.passed = false;
    z.due = now();
  }
  $("dlg").close();
  save();
  list();
  toast("已更新");
}
function exams() {
  let tests = [
    [
      "quick",
      "time",
      "随机抽测",
      "从全部题型中抽取 30 题",
      shuffle(D).slice(0, 30),
      "",
    ],
    [
      "weakExam",
      "wrong",
      "薄弱项强化",
      "抽取个人薄弱项，最多 30 题",
      shuffle(weak()).slice(0, 30),
      "rose",
    ],
    ["full", "list", "全书总测", "247 道词组 · 72 道翻译专项", D, "blue"],
    [
      "pair",
      "book",
      "易混词辨析",
      "对照练习 12 组常混表达，逐题反馈",
      pairs.flat().map((i) => D[i]),
      "amber",
    ],
  ];
  return `<div class="stack"><p>考试采用完整默写，统一交卷后查看成绩。中途退出会自动保存。</p>${tests.map(([k, i, n, t, xs, c]) => (st.runs[k] ? resumeRow(k) : B(tile(i, c) + `<div><b>${n}</b><small>${t}</small></div>` + tag(xs.length + " 题", c) + ic("next", 17), `start('${k}',[${ids(xs)}],'${k == "pair" ? "test" : "exam"}')`, "choice card", xs.length ? "" : "disabled"))).join("")}${past()}</div>`;
}
function past() {
  return `<div class="card"><h2 class="cardhead">最近练习</h2>${
    st.history
      .slice(0, 12)
      .map(
        (t) =>
          `<div class="spread legend"><span>${esc(t.name)} <small>${fmt(t.d)}</small></span><b>${t.s} / ${t.n}</b></div>`,
      )
      .join("") || "<p>完成第一轮后，这里会显示首次作答成绩。</p>"
  }</div>`;
}
function stats() {
  let n = due().length;
  return `<div class="stack"><div class="spread strip"><b>到期复习　${n} 项</b>${n || st.runs.review ? startBtn("开始复习", "review", due(), "review") : "<small>已无到期任务</small>"}</div><div class="grid"><div class="card stack"><h2>每日掌握情况</h2><small>按独立答对统计。Day 5 复测前四天的易错词组和历年题。</small>${pools.map(
    (xs,i) => {
      const m=count(xs,completed)
      return `<div><div class="spread cardhead"><b>Day ${i + 1}${i===4?" 复测":""}</b><small>稳定 ${count(xs,x=>lv(x)===4)}　·　独立答对 ${m} / ${xs.length}</small></div>${bar(m,xs.length)}</div>`;
    },
  ).join(
    "",
  )}</div><div class="stack"><div class="card"><h2>全书 319 项</h2>${ring(D)}</div><div class="card"><h2>复习安排</h2>${[1, 2, 3, 4, 5, 6, 7].map((i) => `<div class="spread legend">${fmt(now() + i)} <b>${count(D, (x) => r(x).due == now() + i)} 项</b></div>`).join("")}</div></div></div>${past()}</div>`;
}

function settings() {
  const field = (label, k, choices) =>
    `<label class="spread wrap"><span>${label}</span><select onchange="st.${k}=+this.value;save()">${opts(choices, Number(st[k]))}</select></label>`;
  return `<div class="study stack"><section class="card versionPanel"><div><h2>当前版本 V${APP_VERSION}</h2><p class="small" role="status" id="updateStatus"></p></div><button id="updateAction" onclick="manageUpdate()">检查更新</button></section>
<section class="card stack"><h2>学习偏好</h2><label class="spread wrap"><span>美式音标</span><select id="phonetics" onchange="st.prefs.phonetics=this.value;draw(false)">${opts([["explicit","展开 r · ər / ɜr"],["hook","带钩写法 · ɚ / ɝ"]],st.prefs.phonetics||"explicit")}</select></label><p class="small phon-sample" lang="en">pressure /${transcribe("pressure")}/　 surgery /${transcribe("surgery")}/</p><label class="spread wrap"><span>词组回忆方式</span><select onchange="st.prefs.mode=this.value;save()">${opts([['write','看中文默写'],['say','先说再写'],['listen','听写'],['rotate','三种轮换']],st.prefs.mode||'write')}</select></label>
${field(
  "每组词汇数量",
  "group",
  [5, 8, 10, 12].map((i) => [i, i + " 个"]),
)}
${field("单次新学上限", "limit", [
  [0, "当天全部"],
  [5, "5 项"],
  [10, "10 项"],
  [20, "20 项"],
  [30, "30 项"],
])}
${field(
  "成绩提醒线",
  "pass",
  [70, 80, 90, 100].map((i) => [i, i + "%"]),
)}
${field("整句判分", "flex", [
  [0, "原文背诵"],
  [1, "翻译练习 · 允许自评"],
])}
<p class="small">分组和上限用于新任务，长句每组 3 条。翻译练习接受题库已关联的译本，其他表达请自行对照。模拟考试始终按指定版本判分。</p>
</section><section class="card stack"><div class="syncrow"><h2>安装与进度保存</h2>${badge()}</div><p>最近保存　<span id="cloudtime">${when(changed)}</span></p><p>已有同步码时，直接加入已有空间。分组、学习日和未完成练习留在本机。</p><div class="tools">${B("个人同步与旧档","syncInfo()","btn")}${B("导出备份","backup()","outline")}${B("合并备份","$('importer').click()","outline")}</div></section>
<div class="card stack"><h2>发音与记忆</h2><p>揭晓答案后，点单词听美式读音，也可点「听词组」「听整句」或「慢速」。原题内置离线合成语音。自定义内容可能调用浏览器语音，未收录的单词不显示音标。</p><p>音标来自 CMUdict 转写和人工补充，ˈ 标主重音，ˌ 标次重音，ː 表示长音。美式音标 ɚ、ɝ 右上角的小钩表示卷舌音色。默认把小钩展开为 r，显示成 ər、ɜr。切换写法不会改变朗读。单词独读和句中连读会有差别，多音词请结合句子理解。谐音只用来联想词义，发音请以音标和词典为准。</p><details><summary>音标资料与许可</summary><p>部分词音参考 Cambridge Dictionary 的 <a href="https://dictionary.cambridge.org/us/pronunciation/english/surgery" target="_blank" rel="noopener">surgery</a>、<a href="https://dictionary.cambridge.org/us/pronunciation/english/worldwide" target="_blank" rel="noopener">worldwide</a>、 <a href="https://dictionary.cambridge.org/pronunciation/english/bilirubin" target="_blank" rel="noopener">bilirubin</a>、<a href="https://dictionary.cambridge.org/pronunciation/english/pathophysiology" target="_blank" rel="noopener">pathophysiology</a> 和 <a href="https://dictionary.cambridge.org/pronunciation/english/tuberculin" target="_blank" rel="noopener">tuberculin</a> 条目。</p><small style="white-space:pre-wrap">CMU Pronouncing Dictionary
Copyright (C) 1993-2015 Carnegie Mellon University. All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions
are met:

1. Redistributions of source code must retain the above copyright
   notice, this list of conditions and the following disclaimer.
   The contents of this file are deemed to be source code.

2. Redistributions in binary form must reproduce the above copyright
   notice, this list of conditions and the following disclaimer in
   the documentation and/or other materials provided with the
   distribution.

This work was supported in part by funding from the Defense Advanced
Research Projects Agency, the Office of Naval Research and the National
Science Foundation of the United States of America, and by member
companies of the Carnegie Mellon Sphinx Speech Consortium. We acknowledge
the contributions of many volunteers to the expansion and improvement of
this dictionary.

THIS SOFTWARE IS PROVIDED BY CARNEGIE MELLON UNIVERSITY ’’AS IS'' AND
ANY EXPRESSED OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO,
THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
PURPOSE ARE DISCLAIMED.  IN NO EVENT SHALL CARNEGIE MELLON UNIVERSITY
NOR ITS EMPLOYEES BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
</small></details></div><div class="card stack"><h2>资料与校对</h2>${B("打开原版 PDF · 11 页", "source()", "outline")}<p>Recitement for Final · 11 页，8 个单元。重复出现的词组按各自题干保留。「2023 秋」单独收录。原文易错词带红色标签，部分原文重点以黄点或高亮标出。</p>${B("查看词组校对项", "go('book');filt='note';draw()", "outline")}${B("清空本机学习进度", "resetAll()", "plain red")}</div></div>`;
}
async function backup() {
  const filename = "杏林词记-" + Date.now() + ".json";
  const payload = JSON.stringify(st);
  const file = new File([payload], filename, { type: "application/json" });
  // Safari can share the JSON file to “存储到文件”, iCloud Drive or another
  // device before falling back to Safari's regular download flow.
  try {
    if (
      typeof navigator.share === "function" &&
      typeof navigator.canShare === "function" &&
      navigator.canShare({ files: [file] })
    ) {
      await navigator.share({
        title: "杏林词记进度备份",
        text: "杏林词记学习进度备份",
        files: [file],
      });
      toast("备份已交由系统分享或存储。");
      return;
    }
  } catch (error) {
    if (error?.name === "AbortError") return;
  }
  const link = document.createElement("a");
  link.download = filename;
  link.href = URL.createObjectURL(
    new Blob([payload], { type: "application/json" }),
  );
  link.hidden = true;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 2000);
  toast("备份已生成；若 Safari 未自动下载，请选择“存储到文件”。");
}
