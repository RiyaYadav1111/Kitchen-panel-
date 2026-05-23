import Column from "./Column"

function KitchenPanel() {

  const receivedOrders = [
    {
      id: 1023,
      items: 2,
      table: 4,
      time: "2:30 PM"
    },

    {
      id: 1026,
      items: 3,
      table: 7,
      time: "2:35 PM"
    }
  ]


  const preparingOrders = [
    {
      id: 1025,
      items: 4,
      table: 2,
      time: "2:15 PM"
    },

    {
      id: 1027,
      items: 2,
      table: 5,
      time: "2:20 PM"
    }
  ]


  const readyOrders = [
    {
      id: 1022,
      items: 2,
      table: 1,
      time: "1:45 PM"
    },

    {
      id: 1028,
      items: 1,
      table: 3,
      time: "1:50 PM"
    }
  ]


  return (
    <div className="bg-[#f8f1e7] p-8 rounded-3xl shadow-lg w-fit">

      <h1 className="text-center text-2xl font-bold text-[#b8860b] mb-8">
        KITCHEN PANEL (CHEF VIEW)
      </h1>


      <div className="flex gap-6">

        <Column
          title="RECEIVED"
          color="bg-[#fde68a]"
          orders={receivedOrders}
        />

        <Column
          title="PREPARING"
          color="bg-[#fde68a]"
          orders={preparingOrders}
        />

        <Column
          title="READY"
          color="bg-[#fde68a]"
          orders={readyOrders}
        />

      </div>

    </div>
  )
}

export default KitchenPanel