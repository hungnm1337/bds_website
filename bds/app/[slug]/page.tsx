import prisma from '@/lib/prisma'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import GallerySlider from '@/components/GallerySlider'
import { Metadata } from 'next'

const BASE_URL = 'https://www.daidocdt.com'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = await prisma.project.findUnique({
    where: { slug }
  })

  if (!project) {
    return {
      title: 'Không tìm thấy dự án'
    }
  }

  const title = `${project.name} - Giá chủ đầu tư | Đại Đô CĐT`
  const description = `Thông tin chi tiết dự án ${project.name} tại ${project.address}. Giá từ ${project.price}. Xem ngay bảng giá chủ đầu tư và chính sách ưu đãi mới nhất.`
  const canonicalUrl = `${BASE_URL}/${slug}`

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      images: [
        {
          url: project.main_image_url,
          width: 1200,
          height: 630,
          alt: project.name,
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [project.main_image_url],
    }
  }
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = await prisma.project.findUnique({
    where: { slug: slug },
    include: { project_image: true }
  })

  if (!project) notFound()

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Trang chủ',
        item: BASE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Dự án',
        item: `${BASE_URL}/du-an`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: project.name,
        item: `${BASE_URL}/${slug}`,
      },
    ],
  }

  const realEstateSchema = {
    '@context': 'https://schema.org',
    '@type': 'Apartment',
    name: project.name,
    description: project.description.replace(/<[^>]+>/g, '').slice(0, 300),
    url: `${BASE_URL}/${slug}`,
    image: project.main_image_url,
    address: {
      '@type': 'PostalAddress',
      streetAddress: project.address,
      addressCountry: 'VN',
    },
    offers: {
      '@type': 'Offer',
      price: project.price,
      priceCurrency: 'VND',
    },
  }

  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(realEstateSchema) }}
      />
      {/* Hero Project — chừa 5rem cho header fixed, ảnh phủ phần viewport còn lại */}
      <div className="relative mt-20 h-[calc(100svh-5rem)] w-full">
        <Image
          src={project.main_image_url}
          alt={project.name}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40 flex items-end">
          <div className="container mx-auto px-6 py-12 text-white">
            <h1 className="text-4xl lg:text-6xl font-bold">{project.name}</h1>
            <p className="text-xl mt-4 opacity-90">{project.address}</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto space-y-10">

            {/* Tổng quan */}
            <section>
              <h2 className="text-2xl font-bold mb-4">Thông tin tổng quan</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 bg-gray-50 p-6 rounded-2xl">
                <div>
                  <p className="text-gray-500 text-sm">Giá từ</p>
                  <p className="font-bold text-[#0F4C81]">{project.price}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Vị trí</p>
                  <p className="font-bold">{project.address}</p>
                </div>
              </div>
            </section>

            {/* Thư viện ảnh — đặt trên mô tả */}
            {project.project_image.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold mb-5">Thư viện hình ảnh</h2>
                <div className="px-6">
                  <GallerySlider
                    images={project.project_image}
                    projectName={project.name}
                  />
                </div>
              </section>
            )}

            {/* Mô tả */}
            <section>
              <h2 className="text-2xl font-bold mb-4">Mô tả dự án</h2>
              <div
                className="prose prose-lg max-w-none text-gray-700"
                dangerouslySetInnerHTML={{ __html: project.description }}
              />
            </section>

            {/* Chi tiết */}
            <section>
              <h2 className="text-2xl font-bold mb-4">Chi tiết sản phẩm</h2>
              <div
                className="prose prose-lg max-w-none text-gray-700"
                dangerouslySetInnerHTML={{ __html: project.detail }}
              />
            </section>

        </div>
      </div>
    </main>
  )
}
