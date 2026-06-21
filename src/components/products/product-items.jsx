


function ProductItems({listnames}) {
    return(
        <div>
            <ul>
                {
                    listnames.map((item,index) => (<li key = {index}>{item}</li>))
                }
            </ul>
        </div>
    );
}
export default ProductItems;