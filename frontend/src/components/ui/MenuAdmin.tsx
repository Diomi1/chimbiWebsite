import Link from "next/link"

export default function Menu() {
  
  const linkStyle = "text-xl transition-all duration-300 ease-in-out hover:text-blue-600"

  return (
    <div className="flex justify-between p-6 items-center">
      <h2 className="font-montserrat font-medium text-3xl duration-300 ease-in-out hover:text-blue-600 cursor-pointer">QueKfe</h2>
      <nav className="flex capitalize gap-4">
          <Link className={`${linkStyle}`} href="/admin/orders">Ordenes</Link>
          <Link className={`${linkStyle}`} href="/admin/debtors">Deudores</Link>
      </nav>
      <div>
        <h2>Idioma</h2>
      </div>
    </div>
  )
}
