import type { Employee, Manager } from "../src/employee";
import type { Seller } from "../src/seller"

describe ('Interface', function () {
    it ('Should support interface', function () {
        const seller: Seller = {
            id: 1,
            name: 'Saeful Rochmat',
            nib: '1234567890',
            npwp: '0987654321',
        }

        //seller.nib = '1111111111' 
        // seller.npwp = '2222222222' // Error: Cannot assign to 'npwp' because it is a read-only property.

        seller.name = 'Saeful Rochmat Ganteng' // Boleh diubah karena bukan readonly
        seller.address = 'Jl. Raya No. 1, Jakarta'
        console.info(seller)
    })

    // Function Interface adalah interface yang mendefinisikan tipe dari sebuah fungsi. Yang artinya, interface ini menentukan bagaimana sebuah fungsi harus ditulis, termasuk tipe parameter yang diterima dan tipe nilai yang dikembalikan.
    // Dengan menggunakan function interface, kita dapat memastikan bahwa fungsi-fungsi yang kita buat sesuai dengan kontrak yang telah ditentukan oleh interface tersebut. Hal ini membantu dalam menjaga konsistensi dan kejelasan kode, serta memudahkan dalam pemeliharaan dan pengembangan aplikasi.
    it ('Should support function interface', function () {

        interface AddFunction {
            (value1: number, value2: number): number; // Function menerima dua parameter yaitu value1 dan value2 bertipe number dan mengembalikan nilai bertipe number
        }

        const add: AddFunction = (value1: number, value2: number): number => {
            return value1 + value2;
        };

        console.info(add(1, 4));
        expect(add(2, 4)).toBe(6);
    });

    // Indexable Interface adalah interface yang mendefinisikan tipe dari sebuah objek yang dapat diakses menggunakan indeks. 
    // Dengan kata lain, indexable interface memungkinkan kita untuk membuat objek yang dapat diakses seperti array atau objek dengan properti dinamis.
    // Indexable interface biasanya digunakan ketika kita ingin membuat objek yang memiliki properti dengan nama yang tidak tetap atau tidak diketahui sebelumnya. Dengan menggunakan indexable interface, kita dapat menentukan tipe dari nilai yang dapat diakses melalui indeks tersebut.
    // Hal ini sangat berguna dalam situasi di mana kita perlu menyimpan data dalam struktur yang fleksibel, seperti array atau objek dengan properti dinamis, sambil tetap menjaga tipe data yang konsisten.
    it ('Should support indexable interface', function () {
        interface StringArray {
            [index: number] : string; // Indexable interface dengan index bertipe number dan nilai bertipe string
        }

        const namaHewan: StringArray = ['Kucing', 'Anjing', 'Kelinci', 'Burung', 'Ikan', 'Ayam'];
        console.info(namaHewan[0])
    });

    it('Should indexable interface for non number index', function() {
        interface StringDictionary {
            [key: string]: string;
        }

        const dictionary: StringDictionary = {
            "nama" : "Saeful Rochmat",
            "alamat" : "Majalengka"
        }

        expect(dictionary["nama"]).toBe("Saeful Rochmat");
        expect(dictionary["alamat"]).toBe("Majalengka")
    })

    it('Should support extends interface', function () {
        const employee: Employee = {
            id : "1",
            name: "Saeful",
            division: "Senior IT",
        }

        const manager: Manager = {
            id: "2",
            name: "Rochmat",
            division: "Junior IT",
            numberOfEmployee: 5,
        }

        console.info("Isi dari employee : ", employee);
        console.info("Isi dari manager : ", manager);
    })

    it('Should support function in interface', function() {
        interface Person {
            name: string,
            sayHello(name: string): string;
        }

        const person: Person = {
            name: "Saeful",
            sayHello : function (name: string): string {
                return `Hello ${name}, my name is ${this.name}`
            }
        }

        console.info(person.name, " : ", person.sayHello("Rochmat"));
    });

    it('Should support intesction types', function () {
        interface hasName {
            name: string;
        }

        interface hasID {
            id : string; 
        }

        type Domain = hasName & hasID;

        const domain: Domain = {
            name : "Saeful",
            id : "1"
        }  
        
        console.info(domain.name, "memiliki domain yang memiliki id & nama tapi nama domain nya sama seperti dengan namanya" ,domain)
    })

    it('Should support type assertions', function() {
        interface Orang {
            nama : string,
            umur : number
        }

        const orang: Orang = {
            nama: "Kiki",
            umur : 1
        }

        const orang2 : Orang = orang as Orang;
        orang2.nama = "kuku";

        console.info(orang2)
    })
});