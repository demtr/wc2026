const hdr = ['Команда','В','Н','П','М','О'];

window.onload = function (ev) {
    let ip = document.querySelector('div.ge');
    for (let g=0; g<cmd.length; g++) {
        let gn = this.document.createElement('div');
        gn.innerHTML = 'Группа '+String.fromCodePoint(65+g);
        ip.append(gn);
        let tb = this.document.createElement('table');
        gn.append(tb)
        for (let i = -1; i < cmd[g].length; i++) {
            let ln = this.document.createElement('tr');
            tb.append(ln);
            if (i>-1) {
                let cell = this.document.createElement('td');
                ln.append(cell);
                cell.innerHTML = cmd[g][i].name;
            }
            for (let j = 0; j < (i === -1 ? hdr.length : cmd[g][i].r.length); j++) {
                let cell = this.document.createElement(i === -1 ? 'th' : 'td');
                ln.append(cell);
                cell.innerHTML = i === -1 ? hdr[j] : cmd[g][i].r[j];
            }
        }
    }
    let div = document.querySelectorAll('.ge > div table tr:nth-child(4)'),
        trd=[];

    for(let i=0;i<div.length; i++) {
        let row=[],rtd;
        rtd = div[i].querySelectorAll('td')
        for(let j=0; j<rtd.length; j++) {
            row.push(rtd[j].textContent)
        }
        trd.push(row);
    }
    trd.sort(
        (a,b)=>{if (+a[5] !== +b[5]) return b[5] - a[5];
            else if (eval(a[4]) !== eval(b[4])) return eval(b[4]) - eval(a[4]);
            else if (a[4][0] !== b[4][0]) return b[4][0] - a[4][0];
            return 0;
        }
    );
    let tb3=this.document.createElement('table');
    tb3.setAttribute('class','third-place');
    // let cap = tb3.createCaption();
    // cap.textContent = 'Рейтинг команд, занявших третьи места';
    let hd = tb3.createTHead(),
        tby = tb3.createTBody(),
        hr = hd.insertRow(-1);
    hr.insertCell().textContent='№ п/п';
    hdr.forEach((el)=>{
        hr.insertCell().textContent=el;
    });
    trd.forEach((el, k)=>{
        let rw = tby.insertRow(-1);
        if (k < 8)
            rw.setAttribute('class','good-place');
        else
            rw.setAttribute('class','bad-place');
        let td = rw.insertCell();
        td.innerHTML = k+1+'.';
        el.forEach ((x, i)=>{
            let td=rw.insertCell();
            if (i==4)
                td.innerHTML = x.replace('-',' - ') + ' = '+eval(x);
            else
                td.innerHTML = x;
        });
    });
    let bb=this.document.querySelector('div#third-place');
    bb && bb.append(tb3);

    bb=this.document.querySelector('div.matches table.m16');
    for(let i=0; i<m16.length; i++) {
        let tr=this.document.createElement('tr');
        bb.append(tr);
        for(j=0; j<m16[i].length; j++) {
            let td=this.document.createElement('td');
            td.innerHTML = m16[i][j];
            tr.append(td);
        }
    }

    bb=this.document.querySelector('div.matches table.m8');
    for(let i=0; i<m8.length; i++) {
        let tr=bb.insertRow(-1);
        for(j=0; j<m16[i].length; j++) {
            let td=tr.insertCell();
            td.innerHTML = m8[i][j];
        }
    }

    bb=this.document.querySelector('div.matches table.m4');
    for(let i=0; i<m4.length; i++) {
        let tr=bb.insertRow(-1);
        for(j=0; j<m16[i].length; j++) {
            let td=tr.insertCell();
            td.innerHTML = m4[i][j];
        }
    }
};