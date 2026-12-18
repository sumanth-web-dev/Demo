import { motion } from 'framer-motion'
import { Container } from '../../components/Container/Container'
import { ProductShowcase } from '../../components/ProductShowcase/ProductShowcase'
import { CTA } from '../../components/CTA/CTA'
import { SEO, WebPageSchema } from '../../components/SEO/SEO'
import { products } from '../../data/products'

export function ProductsPage() {
  return (
    <>
      <SEO
        title="Products — K Voice & AudioStream"
        description="Explore Kyvanta's open-source AI products: K Voice (100% offline Android AI assistant) and AudioStream (realtime voice & transcription studio) with direct APK downloads and GitHub repositories."
        path="/products"
      />
      <WebPageSchema
        title="Products — K Voice & AudioStream"
        description="Explore Kyvanta's open-source AI products: K Voice and AudioStream with interactive problem-to-solution user stories, APK downloads, and GitHub source."
        path="/products"
      />

      {/* Hero */}
      <section className="pt-32 sm:pt-40 pb-16 sm:pb-24 bg-white">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400 mb-4">
              Products
            </span>
            <h1 className="text-4xl sm:text-5xl font-semibold text-slate-900 leading-[1.1] tracking-tight">
              Intelligent products, ready to run.
            </h1>
            <p className="mt-6 text-lg text-slate-500 leading-relaxed max-w-2xl">
              Explore our production voice and AI applications—each engineered from real user problems to clean, verifiable solutions. Download the latest Android APKs directly from GitHub Releases or inspect the full source code.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Product Showcases */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <Container>
          <div className="space-y-12 sm:space-y-16">
            {products.map((product, index) => (
              <ProductShowcase key={product.id} product={product} index={index} />
            ))}
          </div>
        </Container>
      </section>

      <CTA
        label="Custom AI Products"
        title="Want us to build a product like this for your team?"
        description="From offline on-device AI assistants to low-latency WebSocket voice studios, we engineer production software tailored to your workflow."
        primaryAction={{ label: 'Book an AI Strategy Call', to: '/contact' }}
        secondaryAction={{ label: 'Explore Solutions', to: '/solutions' }}
        dark
      />
    </>
  )
}
