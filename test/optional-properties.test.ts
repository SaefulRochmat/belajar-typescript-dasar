// opttional properties merupakan fitur di TypeScript yang memungkinkan kita 
// untuk mendefinisikan properti pada sebuah objek yang tidak wajib diisi. 
// Properti ini ditandai dengan tanda tanya (?) setelah nama properti.

import type { User } from "../src/alias-optional-props";

describe ('Optional Properties', function() {
    it('Should support optional properties in object types', function() {
        const orang : {nama: string, umur: number, alamat?: string|number} = {
            nama: 'Saeful',
            umur: 23,
            // alamat is optional, boleh diisi boleh tidak nilainya
        }

        console.info(orang)
    })

    
    // contoh penggunaan optional properties pada type alias
    it('Should support optional properties in type alias', function() {
        const admin: User = {
            id: '2',
            name: 'Kepul',
            role: 'admin',
            //phone: '9129389018038'// atribut phone dijadikan optional, pada saat membuat object type admin, atribut phone boleh diisi boleh tidak nilainya
        }

        console.info(admin)
    })
})