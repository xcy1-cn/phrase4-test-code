// 1.为按钮绑定点击事件
// 1.添加按钮
const successAdd = document.querySelector('.btn-success')

const addModal = new bootstrap.Modal(document.querySelector('.add-modal'))

successAdd.addEventListener('click', async function () {
    //获取表单里的所有数据
    const form = document.querySelector('#formInfo')
    const data = serialize(form, {
        hash: true,
        empty: true
    })
    //表单数据正确显示
    console.log(data);

    //判断表单数据内的内容是否符合标准
    if (!data.sname || !data.subject || !data.sgender || !data.sage || !data.qualifications) {
        alert('请把内容添加完整再添加')
        return
    }

    //添加功能
    const res = await axios({
        url: 'http://localhost:3000/result',
        method: 'post',
        data
    })
    console.log(res.data);
    //显示提示
    addModal.show()

    setTimeout(function () {
        //添加完成后将输入框内置空
        form.reset()
        //数据添加完成后重新刷新页面
        render()
        addModal.hide()
    }, 1500)
})

//页面渲染
async function render() {
    //通过数据接口拿到基础数据
    const res = await axios({
        url: 'http://localhost:3000/result'
    })
    const result = res.data
    //console.log(result);

    //渲染数据到表单
    document.querySelector('#form-body').innerHTML = result.map((e, index) => {
        //每个数据对象内的信息
        //console.log(e);
        const {
            id,
            sname,
            subject,
            sage,
            qualifications,
            sgender
        } = e

        //此位置的第一项id编号还需要进一步更改，以及如何确定删除或更新某一项的信息时的确定方法。
        return `
            <tr data-id="${id}">
                <th scope="row" > ${index + 1} </th>
                <td> ${sname} </td> 
                <td> ${subject} </td> 
                <td> ${sage} </td> 
                <td> ${sgender} </td> 
                <td> ${qualifications} </td>
                <td>
                <button type="button" class = "btn btn-danger dele-btn"> 删除 </button> 
                <button type = "button"
            class="btn btn-primary edit-btn"> 编辑 </button> 
            </td> 
            </tr>
        `
    }).join('')
}
render()

//编辑功能
//先从接口拿取数据，再显示到弹框栏上
const editModal = new bootstrap.Modal(document.querySelector('.edit-modal'))
// editModal.show()

document.querySelector('.info-table').addEventListener('click', async (e) => {
    //点击编辑按钮
    //console.log(e.target.classList);
    if (!e.target.classList.contains('edit-btn')) {
        // console.log(1);
        return
    }
    //console.log(e.target.parentNode.parentNode.dataset);

    //点击编辑按钮后显示弹出栏
    const {
        id
    } = e.target.parentNode.parentNode.dataset
    // console.log(id);

    //从服务器里拿到对应的id的数据
    const res = await axios({
        url: 'http://localhost:3000/result'
    })
    const result = res.data
    // console.log(result);
    const targetObj = result.filter(e => {
        // console.log(e);
        return e.id === id
    })
    //console.log(obj);
    const [obj] = targetObj
    console.log(obj);

    Object.keys(obj).forEach(key => {
        // console.log(key)
        document.querySelector(`.edit-modal .${key}`).value = obj[key]
    })

    editModal.show()
})

//点击了弹出栏里的提交按钮
//1.将数据提交到数据库；2.清空表单；3.关闭弹出栏
document.querySelector('.submit-btn').addEventListener('click', async () => {

    const {
        sname,
        subject,
        sage,
        qualifications,
        sgender,
        id
    } = serialize(document.querySelector('.edit-form'), {
        hash: true,
        empty: true
    })

    if (!sname || !subject || !sgender || !sage || !qualifications) {
        alert('请把内容添加完整再添加')
        return
    }

    // console.log(sname);

    axios({
        url: `http://localhost:3000/result/${id}`,
        method: 'put',
        data: {
            sage,
            sgender,
            sname,
            subject,
            qualifications
        }
    }).then(res => {
        //提交后重新渲染页面，关闭弹框
        render()
        editModal.hide()
    }).catch(err => {
        console.dir(err.response);
    })
})

//删除功能
const deleModal = new bootstrap.Modal(document.querySelector('.dele-modal'))
// deleModal.show()

const deleCancel = document.querySelector('.dele-cancel')

const deleConfirm = document.querySelector('.dele-confirm')

document.querySelector('.info-table').addEventListener('click', async function (e) {
    if (!e.target.classList.contains('dele-btn')) {
        // console.log(1);
        return
    }

    //获取要删除的目标id
    const {
        id
    } = e.target.parentNode.parentNode.dataset
    // console.log(id);

    //弹框显示是否确定删除
    deleModal.show()
    deleConfirm.addEventListener('click', async function () {
        await axios({
            url: `http://localhost:3000/result/${id}`,
            method: 'delete',
        }).then(res => {
            render()
            //隐藏删除提示框
            deleModal.hide()
        }).catch(err => {
            console.dir(err.response.data.message);
        })
    })
})