describe('Interface', function () {
    it('Should support interface', function () {
        const seller = {
            id: 1,
            name: 'Saeful Rochmat',
            nib: '1234567890',
            npwp: '0987654321',
        };
        //seller.nib = '1111111111' 
        // seller.npwp = '2222222222' // Error: Cannot assign to 'npwp' because it is a read-only property.
        seller.name = 'Saeful Rochmat Ganteng'; // Boleh diubah karena bukan readonly
        seller.address = 'Jl. Raya No. 1, Jakarta';
        console.info(seller);
    });
    // Function Interface adalah interface yang mendefinisikan tipe dari sebuah fungsi. Yang artinya, interface ini menentukan bagaimana sebuah fungsi harus ditulis, termasuk tipe parameter yang diterima dan tipe nilai yang dikembalikan.
    // Dengan menggunakan function interface, kita dapat memastikan bahwa fungsi-fungsi yang kita buat sesuai dengan kontrak yang telah ditentukan oleh interface tersebut. Hal ini membantu dalam menjaga konsistensi dan kejelasan kode, serta memudahkan dalam pemeliharaan dan pengembangan aplikasi.
    it('Should support function interface', function () {
        const add = (value1, value2) => {
            return value1 + value2;
        };
        console.info(add(1, 4));
        expect(add(2, 4)).toBe(6);
    });
    // Indexable Interface adalah interface yang mendefinisikan tipe dari sebuah objek yang dapat diakses menggunakan indeks. 
    // Dengan kata lain, indexable interface memungkinkan kita untuk membuat objek yang dapat diakses seperti array atau objek dengan properti dinamis.
    // Indexable interface biasanya digunakan ketika kita ingin membuat objek yang memiliki properti dengan nama yang tidak tetap atau tidak diketahui sebelumnya. Dengan menggunakan indexable interface, kita dapat menentukan tipe dari nilai yang dapat diakses melalui indeks tersebut.
    // Hal ini sangat berguna dalam situasi di mana kita perlu menyimpan data dalam struktur yang fleksibel, seperti array atau objek dengan properti dinamis, sambil tetap menjaga tipe data yang konsisten.
    it('Should support indexable interface', function () {
        const namaHewan = ['Kucing', 'Anjing', 'Kelinci', 'Burung', 'Ikan', 'Ayam'];
        console.info(namaHewan[0]);
    });
    it('Should indexable interface for non number index', function () {
        const dictionary = {
            "nama": "Saeful Rochmat",
            "alamat": "Majalengka"
        };
        expect(dictionary["nama"]).toBe("Saeful Rochmat");
        expect(dictionary["alamat"]).toBe("Majalengka");
    });
    it('Should support extends interface', function () {
        const employee = {
            id: "1",
            name: "Saeful",
            division: "Senior IT",
        };
        const manager = {
            id: "2",
            name: "Rochmat",
            division: "Junior IT",
            numberOfEmployee: 5,
        };
        console.info("Isi dari employee : ", employee);
        console.info("Isi dari manager : ", manager);
    });
    it('Should support function in interface', function () {
        const person = {
            name: "Saeful",
            sayHello: function (name) {
                return `Hello ${name}, my name is ${this.name}`;
            }
        };
        console.info(person.name, " : ", person.sayHello("Rochmat"));
    });
    it('Should support intesction types', function () {
        const domain = {
            name: "Saeful",
            id: "1"
        };
        console.info(domain.name, "memiliki domain yang memiliki id & nama tapi nama domain nya sama seperti dengan namanya", domain);
    });
    it('Should support type assertions', function () {
        const orang = {
            nama: "Kiki",
            umur: 1
        };
        const orang2 = orang;
        orang2.nama = "kuku";
        console.info(orang2);
    });
});
export {};
//# sourceMappingURL=interface.test.js.map