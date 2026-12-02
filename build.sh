#!/bin/sh
# Joins the parts in src/ into index.html. Run: sh build.sh
cd "$(dirname "$0")/src" || exit 1
cat a_head.html b_core.js c_interior.js d_char.js e_outdoor.js \
    j1_base.js j2_pond.js j3_animals.js j4_bar.js j5_air.js j6_pets.js j7_farm.js \
    k1_museum.js k2_hamburg.js k3_travel.js k4_hh2.js l1_raja.js l2_raja2.js l3_raja3.js l4_reef.js m1_homes.js \
    f_ui_audio.js h_phone.js i_map.js g_loop.js > ../index.html
printf '</script>\n</body>\n</html>\n' >> ../index.html
echo "index.html built"
