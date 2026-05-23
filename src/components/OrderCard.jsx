function OrderCard(props) {

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">

      <div className="flex justify-between items-start">

        <div>

          <h2 className="font-bold text-gray-800 text-lg">
            #{props.orderNumber}
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            {props.items} Items
          </p>

        </div>


        <div className="flex items-center gap-3">

          <p className="text-sm font-medium text-gray-700">
            Table {props.table}
          </p>

          <button className="text-gray-400 text-xl">
            ⋮
          </button>

        </div>

      </div>


      <p className="text-sm text-gray-500 mt-4">
        {props.time}
      </p>

    </div>
  )
}

export default OrderCard