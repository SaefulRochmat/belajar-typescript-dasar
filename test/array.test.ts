describe ('Array', function() {
    it ('Should be Array', function() {
        // Array generic
        const names: string[] = ['Saeful', 'Rochmat', 'Asep'];
        const umur: number[] = [23, 20, 19];
        const isMaried: boolean[] = [false, true, false];
    })
    it ('Should be support ReadonlyArray', function() {
        // ReadonlyArray tidak bisa diubah
        const Hobbies: ReadonlyArray<string> = ['Coding', 'Gaming', 'Traveling'];
        console.info(Hobbies)
    })

    it ('Should Support Tuple', function() {
        // Array Tuple
        const person : readonly[string, number] = ['Saeful', 23];

        console.info(person)
    })
})