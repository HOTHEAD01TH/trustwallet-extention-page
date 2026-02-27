import { useState } from 'react'
import { DynamicContextProvider, useDynamicContext } from "@dynamic-labs/sdk-react-core";
import { EthereumWalletConnectors } from "@dynamic-labs/ethereum";

const faqData = [
  {
    q: 'What is the Trust Wallet Card?',
    a: 'The Trust Wallet Card allows you to use your crypto to pay for everyday purchases anywhere Visa, Apple Pay, or Google Pay are accepted.'
  },
  {
    q: 'Where can I use the card?',
    a: 'You can use your card worldwide at millions of merchants, including online stores and physical shops that accept Visa, Apple Pay, or Google Pay.'
  },
  {
    q: 'Which currencies are supported?',
    a: 'You can pay in over 100 local currencies, including USD, EUR, and GBP, making it easy to use your crypto anywhere in the world.'
  },
  {
    q: 'Are there any hidden fees?',
    a: "No hidden fees. You get competitive exchange rates from trusted providers, so you always know exactly what you're paying."
  },
  {
    q: 'How do I get early access?',
    a: 'Simply click the "Get Access" button and follow the steps inside your Trust Wallet app to unlock the card.'
  },
]

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-gray-200 cursor-pointer" onClick={() => setOpen(!open)}>
      <div className="flex justify-between items-center py-7 px-4">
        <span className="text-[18px] font-bold text-gray-900">{question}</span>
        <span className="text-2xl text-gray-400 font-light leading-none select-none">{open ? '−' : '+'}</span>
      </div>
      {open && (
        <p className="pb-6 px-4 text-[16px] text-gray-500 leading-relaxed">{answer}</p>
      )}
    </div>
  )
}

// Inner app — has access to Dynamic context
function TrustApp() {
  const { setShowAuthFlow, primaryWallet, handleLogOut } = useDynamicContext()
  const isConnected = !!primaryWallet

  const handleGetAccess = () => {
    if (!isConnected) {
      setShowAuthFlow(true)
    }
  }

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'Geist, sans-serif' }}>

      {/* NAV */}
      <nav className="mt-2 flex items-center justify-between px-10 py-3 max-md:px-5">
        <img src="/trustlog.svg" alt="Trust" className="mt-1 h-10 w-auto object-contain" />
        {/* Show wallet info in nav when connected */}
        {isConnected && (
          <div className="flex items-center gap-3">
            <span className="text-[13px] text-gray-500 font-mono bg-gray-100 px-3 py-1.5 rounded-full">
              {primaryWallet.address.slice(0, 6)}...{primaryWallet.address.slice(-4)}
            </span>
            <button
              onClick={handleLogOut}
              className="text-[13px] text-gray-500 hover:text-red-500 transition-colors"
            >
              Disconnect
            </button>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="flex items-center justify-between max-w-6xl mx-auto pl-8 pr-20 pt-10 pb-20 gap-10 max-md:flex-col max-md:px-5 max-md:pt-10 max-md:pb-14">
        <div className="flex-1 max-w-lg pl-4 max-md:max-w-full max-md:pl-0">
          <div className="mb-6">
            <img src="/trustwallet.svg" alt="Trust Wallet Card" className="h-10 object-contain" />
          </div>

          <p className="text-[17px] font-medium leading-relaxed mb-4" style={{ maxWidth: '620px', color: '#24244f' }}>
            Unlock the power of your crypto: Use crypto to pay for everyday essentials anywhere Apple Pay, Google Pay, or Visa is accepted. Welcome to Early Access!
          </p>
          <p className="text-[17px] font-medium leading-relaxed mb-10 md:whitespace-nowrap" style={{ color: '#24244f' }}>
            Click Get Access to unlock the Trust Wallet Card in your wallet.
          </p>

          <button
            onClick={handleGetAccess}
            className="text-white font-bold text-[16px] px-8 py-3.5 rounded-full transition-all duration-300"
            style={{
              backgroundImage: 'linear-gradient(to right, #4affae 50%, #1919ff 50%)',
              backgroundSize: '200% 100%',
              backgroundPosition: 'right bottom',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.backgroundPosition = 'left bottom'
              e.currentTarget.style.color = '#000'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.backgroundPosition = 'right bottom'
              e.currentTarget.style.color = '#fff'
            }}
          >
            {isConnected ? 'Order' : 'Get Access'}
          </button>
        </div>

        <div className="flex-1 flex justify-end pl-6 max-md:w-full max-md:justify-center max-md:pl-0">
          <img src="/cards.svg" alt="Cards" className="w-[500px] h-[400px] object-contain max-md:w-full max-md:max-w-[420px] max-md:h-auto" />
        </div>
      </section>

      {/* FEATURE CARDS */}
      <section className="grid grid-cols-3 gap-8 max-w-6xl mx-auto px-8 pb-28 max-md:grid-cols-1 max-md:px-5 max-md:pb-20">
        <div className="bg-[#f5f6f8] rounded-2xl p-9 flex flex-col border border-gray-200">
          <h3 className="text-[22px] font-bold text-gray-900 mb-4">Worldwide coverage</h3>
          <p className="text-[15px] text-gray-600 leading-relaxed">
            Pay with your card at a wide selection of businesses around the world, including Apple Pay and Google Pay.
          </p>
          <div className="flex justify-center mt-10">
            <img src="/glove.svg" alt="Globe" className="w-56 h-56 object-contain" />
          </div>
        </div>

        <div className="bg-[#f5f6f8] rounded-2xl p-9 flex flex-col border border-gray-200">
          <h3 className="text-[22px] font-bold text-gray-900 mb-4">+100 local currencies</h3>
          <p className="text-[15px] text-gray-600 leading-relaxed">
            Easily pay with USD, EUR, GBP, and over 100 different currencies at any store.
          </p>
          <div className="flex justify-center mt-10">
            <img src="/shield.svg" alt="Shield" className="w-56 h-56 object-contain" />
          </div>
        </div>

        <div className="bg-[#f5f6f8] rounded-2xl p-9 flex flex-col border border-gray-200">
          <h3 className="text-[22px] font-bold text-gray-900 mb-4">Competitive rates</h3>
          <p className="text-[15px] text-gray-600 leading-relaxed">
            Get the best rates from trusted suppliers, with no hidden fees when you pay with your trust card.
          </p>
          <div className="flex justify-center mt-10">
            <img src="/apps.svg" alt="Cards" className="w-56 h-56 object-contain" />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="w-full pb-28">
        <h2 className="text-[28px] font-bold text-center text-gray-900 mb-10 px-8">
          Frequently Asked Questions
        </h2>
        <div className="border-t border-gray-200 max-w-6xl mx-auto px-10 max-md:px-5">
          {faqData.map((item, i) => (
            <FAQItem key={i} question={item.q} answer={item.a} />
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-8 pb-10 max-md:px-5">
        <div className="bg-[#f5f6f8] rounded-2xl border border-gray-200 py-12 px-14 max-md:px-6">
          <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-[220px_130px_175px_150px_120px_220px_1fr]">

            <div className="flex flex-col items-start">
              <img src="/verticalLogo.svg" alt="Trust" className="w-64 h-64 object-contain" />
            </div>

            <div className="flex flex-col gap-3">
              <div className="text-[16px] font-bold text-gray-900 mb-2">Wallet</div>
              {['Mobile App', 'Browser Extension'].map(l => (
                <a key={l} href="#" className="text-[15px] text-gray-500 hover:text-[#1919ff] transition-colors">{l}</a>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <div className="text-[16px] font-bold text-gray-900 mb-2">Features</div>
              {['Buy Crypto', 'Swaps', 'Staking', 'NFTs', 'Security', 'SWIFT: Smart Contract Wallet'].map(l => (
                <a key={l} href="#" className="text-[15px] text-gray-500 hover:text-[#1919ff] transition-colors">{l}</a>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <div className="text-[16px] font-bold text-gray-900 mb-2">Build</div>
              {['Developer Docs', 'Wallet Core', 'Submit dApp', 'Get assets listed'].map(l => (
                <a key={l} href="#" className="text-[15px] text-gray-500 hover:text-[#1919ff] transition-colors">{l}</a>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <div className="text-[16px] font-bold text-gray-900 mb-2">Support</div>
              {['FAQ', 'Contact Ss'].map(l => (
                <a key={l} href="#" className="text-[15px] text-gray-500 hover:text-[#1919ff] transition-colors">{l}</a>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <div className="text-[16px] font-bold text-gray-900 mb-2">Wallet</div>
              {['About', 'About Us', 'Careers', 'Press Kit', 'Terms of Service', 'Privacy Notice', 'Cookie Preferences', 'Cookie Notice', 'Blog'].map(l => (
                <a key={l} href="#" className="text-[15px] text-gray-500 hover:text-[#1919ff] transition-colors">{l}</a>
              ))}
            </div>

            <div className="flex items-start justify-start md:justify-start md:-ml-30 max-md:-mt-4">
              <div className="flex items-center gap-3 md:ml-0">
                <img src="/iso.svg" alt="ISO 27701" className="w-[72px] h-[72px] object-contain" />
                <img src="/iso2.svg" alt="ISO 27001" className="w-[72px] h-[72px] object-contain" />
              </div>
            </div>

          </div>
        </div>
      </footer>

    </div>
  )
}

// Root export — wraps everything in DynamicContextProvider
export default function App() {
  return (
    <DynamicContextProvider
      settings={{
        environmentId: "d43e4f46-50e3-4690-a290-89f4d8f56acd",
        walletConnectors: [
          EthereumWalletConnectors,
        ],
      }}
    >
      <TrustApp />
    </DynamicContextProvider>
  )
}
