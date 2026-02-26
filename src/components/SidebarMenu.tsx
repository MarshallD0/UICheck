type SidebarItem = {
  id: string
  label: string
}

type SidebarMenuProps = {
  items: SidebarItem[]
  activeId: string
  onSelect: (id: string) => void
}

function SidebarMenu({ items, activeId, onSelect }: SidebarMenuProps) {
  return (
    <nav aria-label="Sidebar menu" className="space-y-2">
      {items.map((item) => {
        const isActive = item.id === activeId

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            className={`w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
              isActive
                ? 'bg-indigo-100 text-indigo-700'
                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
            }`}
          >
            {item.label}
          </button>
        )
      })}
    </nav>
  )
}

export default SidebarMenu
