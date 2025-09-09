"use client"

import { usePathname } from "next/navigation"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../components/ui/breadcrumb"
import { Fragment } from "react"
import { db } from "../firebase"
import { useDocumentData } from "react-firebase-hooks/firestore"
import { doc } from "firebase/firestore"

function Breadcrumbs() {
  const path = usePathname()
  const segments = path.split("/").filter(Boolean)

  // 👉 ดึง id ออกมาจาก path เช่น /doc/abc123 → abc123
  const docId = segments.includes("doc") ? segments[segments.indexOf("doc") + 1] : null

  // 👉 ใช้ id ไปดึง document จาก Firestore
  const [data] = useDocumentData(docId ? doc(db, "documents", docId) : null) 

console.log(data);

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>

        {segments.map((segment, index) => {
          if (!segment) return null
          const href = `/${segments.slice(0, index + 1).join("/")}`

          return (
            <Fragment key={segment}>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                {segment === "doc" ? (
                  <BreadcrumbPage>{segment}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink href={href}>
                    {data?.title} {/* แสดงชื่อจาก Firestore ถ้ามี */}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </Fragment>
          )
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}

export default Breadcrumbs
