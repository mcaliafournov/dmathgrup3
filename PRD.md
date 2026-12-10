# Product Requirement Design

## Halaman Website

### 1. Dashboard 

Pada bagian ini pengguna bisa membaca isi dari web ini tuh apa bisa dikasih tulisan "Welcome to Our Final Project Graph Theory & Matrix Application" lalu ditambahain kata kata "Explore how graph and matrices work together to model connections, calculate paths, and final find the shortest route."
    nah abis ini di bagian bawahnya ada 3 bagian yang mereka bisa pencet. nah bagian ini cukup dibuat kotak menyamping aja ya seperti kartu
    bagian 1 = "Team profile" lalu 
    bagian 2 = "Graph Matrix App"
    bagian 3 = "Java Route Finder"
    pengguna bisa memilih mana bagian mana yang mereka inginkan dengan mengklik tombol "view" pada setiap bagiannya 
        dibagian bawah bisa ditulis "What will you learn here ?" dan ini beberapa poin jawabannya :
        What you will learn here:
        - How to represent a graph as an adjacency matrix
        - How matrix powers show number of paths
        - How to find the shortest path between two nodes

### 2. Team Profiles

Halaman "Team Profiles" berisis 3 anggota, dimana tiga anggota akan menampilkan foto, nama, student ID, kontribusi, dan "As" / sebagai apa si anggota ini.

Student 1 
foto : Maria Calia.jpeg
Nama : Maria Caliafournov
Student ID : 021202600025
Kontribusi : DevOps & Project Manager / Team Leader
sebagai : ✯⁠ Led the team by coordinating tasks and managing timelines.
✯⁠ Oversaw the entire development workflow.
Handled deployment using GitHub and Streamlit Community Cloud.
✯⁠ Managed version control and repository structure.
Ensured final deployment met project requirements.

Student 2
foto : Bintang Prabu.jpeg
Nama : Bintang Prabu Ashar Setiawan
Student ID : 021202600001
Kontribusi : Quality Assurance (QA) & Finalize
sebagai : ✯ Conducted thorough testing of all features to detect bugs, UI inconsistencies, and functionality issues.
✯ Reported issues to the developers and verified fixes to ensure the system operated smoothly.
✯Reviewed the entire web application for quality, completeness, and user experience before final submission.
✯ Finalized all project components, including documentation, formatting, and the submission file.
✯ Ensured that the deployed website and project report met academic standards and were error-free.

Student 3
foto : Gladys Gricelya.jpeg
Nama : Gladys Gricelya Puanglangi
Student ID : 021202600019
Kontribusi : Back-End Developer & Full-Stack Develope
sebagai : ✯ Developed the server-side logic and built the core functionalities required for the web application.
✯ Designed and managed the data flow between the front-end and back-end components.
✯ Implemented APIs and ensured proper communication between the user interface and the database.
✯ Provided full-stack support by assisting with front-end integration and troubleshooting issues during development.
✯ Ensured the overall performance, stability, and functionality of the system.

### 3. Graph Matrix App

Halaman "Graph Matrix App" berisi :
a. Section Utama untuk input data
Pada section pengguna harus memasukan 2 data yaitu jumlah "Nodes" dan jumlah "Edges" yang nodes itu 2 sampai 15, dan edgesnya itu mengikuti si nodes kalau di kasus web kakak senior ku jika kita memasukkan nodes 15 maka edgesnya bisa sampai 105, itu kayaknya ada rumusnya deh.

b. Section "Graph Visualization"
    Pada section ini terdapat visualisasi "Graph Tidak Berarah" dari hasil input data pada "Section Utama". lalu disection ini juga ada "Graph Information" yang berisis : 1. Nodes
        Berisis nilai jumlah nodes
    2. Edges
    Berisis nilai jumalah Edges
    3. Density
    4. Connected 
        pada bagian connected itu tulisannya "Yes" or "No" dimana jika ada satu node yang tidak terkoneski, maka otomatis nilainya "No" selain itu "Yes"
    
c. Section "Node Degrees"
    Section "Node degrees" menampilkan :
    1. Note Degrees Calculation
        Note Degrees Calculation adalah Bar Chart dimana X adalah nodes dan Y adalah degree
    2. Degree Statistics 
        Degree Statistics adalah jumlah "Degree" pada sebuah "Node".m Untuk tampilannya dibuat jadi tabel aja seperti :

        node    |   Degree
        1       |   3 Connection(s)
        2       |   1 Connection
        3       |   4 Connection(s)
        n       |   x Connection(s)

    Semua hasilnya, itu berdasarkan input data dari "Section Utama"
d. Section " Adjacency Matrix"
    Section "Adjacency Matrix" berisi :
    1. Adjacency Matrix
        isinya itu adalah tabel :

        1    |      2   |    3   |   n
    1|  0    |    5         | 10  |   x|
    2|   5   |    0     | 9
    3|       |           |
    n|       |

    n = node


    2. Matrix Properties
        isinya itu adalah 
        1. Shapes
            bentuknya itu adalah (x,y) dimana x adalah jumlah node nya
        2. Total elements
            hasil dari perkalian "Shapes" misal (6, 6) maka "Total Elemens" nya 36
        3. Non-Zero Elemens
            jumalah angka yang bukan 0 pada matrix
        4. Matrix Density
            Density = Non Zero Elements/ Total elements
        5. Symmetric
            kondisi ketika nilai hubungan antara dua node sama jika posisi baris dan kolomnya ditukar.
        6. Trace 
            adalah jumlah seluruh elemen yang berada pada diagonal utama (main diagonal) sebuah matriks.


    3. Matrix Heatmap
        ini adalah grafik heatmap x dan y 
        x adalah jumlah node dari terkecil hingga terbesar
        y adalah jumlah node dari terbesar hingga terkecil

        1
        2
        3
        4
        5
        6
            123456

    semua hasilnya itu berdasarkan input dari data ":Section Utama"

### 4. Java Route Finder
Halaman "Java Route Finder" berisi :
    a. section select your route
        pada secrtion ini pengguna harus memilih tujuan pergi dari daerah a ke daerah b, untuk daerahnya ini khusus pulau jawa saja 
        contoh:
        start city : jakarta
        Destination city : surabaya
        nah di dalam start city dan destination city itu pengguna bisa memilih daerah yang mereka mau jadi banyak pilihan daerahnya.
    
    b. section routing options
        pada section ini akan ada 2 pilihan untuk membantu pengguna memilih rute 
        pilihan :
        1. Use ORSM for accurate routing (recommended)
        2. Show alternative routes
        pengguna bisa memilih kedua itu atau satu saja jika sudah maka bisa pencet tombol find routes yang terletak dibawahnya 

    c. section Interactive Java Maps
    pada section ini akan ada gambar peta pulau jawa dan di gambar ini akan ada garis hasil peta tujuan dari "select your route" dan "routing options" 
        di gambar ini bisa diberikan "maps legend" bair paham ini menunjukan apa 
        contoh 
        titik hijau memunjukan "start city"
        titik merah menunjukan "destinasi"
        titik biru menunjukan "route stops" 
        titik hitam menunjukan "other cities"
        routing info :
        orange line = selected route
        click on markers for city info
        click on route line for route details

    d. section Available routes
        pada section ini berisikan total jarak tempuh dalam "KM" dan waktu dalam "jam dan menit" hasil dari "select your route" dan "routing options" 

    e. section "Route Details"
        pada section ini pengguna bisa melihat hasil dari semua rancangan mulai dari section "select your route" sampai "available route"
        contoh : 
        start : jakarta 
        destination : surabaya 
        total distance : 601km
        estimated duration : 15 hours 15 minutes
        number of stops : 3


## Aturan

1. Website ini masih murni menggunakan HTML, CSS dan JavaScript, jadi jangan menggunakan freamwork website.
2. gunakan TailwindCSS untuk mempercantik webnya

3. Website harus menggunakan bahasa inggris
4. Ada slidebar di website
5. Website harus responsive, artinya bisa dipakai di laptop, tablet dan mobile.
6. di sidebar, section paling bawah ada "Development Team" berisi nama-nama dan nim nya dengan pola :
{nama} ({Student_ID}))
contoh
Development Team
Bintang(0987654)
Gladys(09754279)
7. design ui nya mengikuti folder "ui-design"
8. buat bagian team profiles yang foto dan gambarnya itu tolong bisa diubah mengikuti folder"foto-profile"
9. buat bagian yang dibawah potho profile tolong di tambahkan sesuai yang sudah saya tulis dan kalau bisa dibuat rapih

data Development Team diambil dari "Team Profiles"