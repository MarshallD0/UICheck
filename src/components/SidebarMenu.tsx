type SidebarItem = {
  id: string
  label: string
}

type SidebarMenuProps = {
  items: SidebarItem[]
}

function SidebarMenu({ items }: SidebarMenuProps) {
  return (
    <nav aria-label="Sidebar menu" className="space-y-2">
      {items.map((item) => {
        return (
          <button
            key={item.id}
            type="button"
            className="w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-gray-700 transition hover:bg-gray-100 hover:text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            {item.label}
          </button>
        )
      })}
    </nav>
  )
}

export default SidebarMenu
