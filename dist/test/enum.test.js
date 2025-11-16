// enum adalah tipe data yang berisi kumpulan nilai konstan atau tetap
// enum digunakan untuk mendefinisikan sekumpulan nilai yang berhubungan
// enum biasanya digunakan untuk mendefinisikan status, kategori, atau tipe data tertentu
import { CustomerType } from '../src/enum';
describe('Enum', function () {
    it('Should support enum types', function () {
        const Saeful = {
            id: 1,
            name: 'Saeful Rochmat',
            type: CustomerType.VIP,
        };
        console.info(Saeful);
    });
});
//# sourceMappingURL=enum.test.js.map