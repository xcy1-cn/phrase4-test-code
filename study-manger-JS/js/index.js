// 1.为按钮绑定点击事件
// 1.添加按钮
const successAdd = document.querySelector('.btn-success')

successAdd.addEventListener('click', function(){
    //获取表单里的所有数据
    const form = document.querySelector('#formInfo')
    const data = serialize(form, {hash: true, empty: true})
    //
    console.log(data);
    
    
})