import { insurancePartners, paymentMethods } from "../../data/content";

export const Insurance = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" style={{ color: '#0F172A' }}>
            Kemudahan Pembayaran untuk Anda
          </h2>
          <p className="text-lg md:text-xl max-w-3xl mx-auto" style={{ color: '#6B7280' }}>
            Berbagai opsi pembayaran untuk kenyamanan Anda
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Insurance Partners */}
          <div className="rounded-3xl p-8" style={{ backgroundColor: '#F0FDFA' }}>
            <h3 className="text-xl font-bold mb-6 text-center" style={{ color: '#0F172A' }}>
              Asuransi yang Diterima
            </h3>

            <div className="grid grid-cols-3 gap-4 mb-6">
              {insurancePartners.map((partner, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-4 flex items-center justify-center shadow-sm hover:shadow-md transition-shadow"
                >
                  <span className="text-sm font-medium text-gray-600 text-center">
                    {partner}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-center text-gray-500 text-sm mb-4">
              Dan 15+ asuransi lainnya
            </p>

            <div className="text-center">
              <button
                className="px-5 py-2.5 rounded-xl font-semibold transition-all border-2"
                style={{ borderColor: '#0891B2', color: '#0891B2' }}
              >
                Cek apakah asuransi Anda tercover
              </button>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="rounded-3xl p-8" style={{ backgroundColor: '#F0FDFA' }}>
            <h3 className="text-xl font-bold mb-6 text-center" style={{ color: '#0F172A' }}>
              Metode Pembayaran
            </h3>

            <div className="space-y-6">
              {/* Cash */}
              <div className="bg-white rounded-xl p-4">
                <h4 className="font-semibold mb-2" style={{ color: '#0F172A' }}>Tunai</h4>
                <p className="text-sm text-gray-500">
                  Pembayaran langsung di kasir klinik
                </p>
              </div>

              {/* Cards */}
              <div className="bg-white rounded-xl p-4">
                <h4 className="font-semibold mb-3" style={{ color: '#0F172A' }}>
                  Kartu Kredit/Debit
                </h4>
                <div className="flex flex-wrap gap-2">
                  {paymentMethods.cards.map((card, index) => (
                    <span
                      key={index}
                      className="bg-gray-100 px-3 py-1 rounded-lg text-sm text-gray-600"
                    >
                      {card}
                    </span>
                  ))}
                </div>
              </div>

              {/* E-Wallet */}
              <div className="bg-white rounded-xl p-4">
                <h4 className="font-semibold mb-3" style={{ color: '#0F172A' }}>
                  QRIS & E-Wallet
                </h4>
                <div className="flex flex-wrap gap-2">
                  {paymentMethods.ewallet.map((wallet, index) => (
                    <span
                      key={index}
                      className="bg-gray-100 px-3 py-1 rounded-lg text-sm text-gray-600"
                    >
                      {wallet}
                    </span>
                  ))}
                </div>
              </div>

              {/* Installment */}
              <div className="bg-white rounded-xl p-4">
                <h4 className="font-semibold mb-3" style={{ color: '#0F172A' }}>
                  Cicilan 0% hingga 12 bulan
                </h4>
                <div className="flex flex-wrap gap-2">
                  {paymentMethods.installment.map((bank, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 rounded-lg text-sm font-medium"
                      style={{ backgroundColor: 'rgba(8, 145, 178, 0.1)', color: '#0891B2' }}
                    >
                      {bank}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Insurance;
