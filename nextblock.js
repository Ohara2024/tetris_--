  /*
   * 次のブロックを設定
   */
  setNext() {
    this.block.type = this.next;
    //2)落ちてくるブロックを変えてみよう
    //各値の割合を指定（例: 75%、5%、5%、5%、5%、5%、5%、5%）
    const ratios = [75, 5, 5, 5, 5, 5, 5, 5];
    // ランダムな値を取得
    this.next = this.getRandomValueWithRatio(ratios);
  },
  getRandomValueWithRatio(ratios) {
    // 各割合の合計を計算
    const totalRatio = ratios.reduce((acc, ratio) => acc + ratio, 0);
    // 0から1までのランダムな値を生成
    const randomValue = Math.random();
    // 各割合に基づいて値を選択
    let cumulativeRatio = 0;
    for (let i = 0; i < ratios.length; i++) {
        cumulativeRatio += ratios[i] / totalRatio;
        if (randomValue <= cumulativeRatio) {
            // 選択された値を返す（1から8までの値なので、+1する）
            return i + 1;
        }
    }
},