class Solution {
    isValidSudoku(board) {
        const n = board.length

        for(let i = 0;i<n;i++){
            const row = new Set()
            for(let j = 0;j <board[i].length;j++){
                if(board[i][j] !== "."){
                if(row.has(board[i][j])){
                    return false
                }
                row.add(board[i][j])
                }
            }
        }

        for(let i = 0;i<n;i++){
            const column = new Set()
            for(let j = 0;j <n;j++){
                if(board[j][i] !== "."){
                if(column.has(board[j][i])){
                    return false
                }
                column.add(board[j][i])
                }
            }
        }

        for(let i = 0;i<n;i+=3){
            for(let j = 0;j<n;j+=3){
                const three = new Set()
                for(let r = i;r<i+3;r++){
                    for(let c = j;c<j+3;c++){
                        if(board[r][c] !== "."){
                        if(three.has(board[r][c])){
                            return false
                        }
                        three.add(board[r][c])
                        }
                    }
                }
            }
        }

        return true
    }
}