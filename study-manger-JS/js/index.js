// 1.为按钮绑定点击事件
// 1.添加按钮
const successAdd = document.querySelector('.btn-success')

successAdd.addEventListener('click', function(){
    //获取表单里的所有数据
    const form = document.querySelector('#formInfo')
    const data = serialize(form, {hash: true, empty: true})
    //表单数据正确显示
    console.log(data);
    

    
})

//页面渲染
async function render(){
    //通过数据接口拿到基础数据
    const res = await axios({
        url: 'http://localhost:3000/result'
    })
    const result = res.data
    console.log(result);
}
render()