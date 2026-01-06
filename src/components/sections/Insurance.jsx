import { insurancePartners, paymentMethods } from "../../data/content";
import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";
import Button from "../ui/Button";

export const Insurance = () => {
  return (
    <section className="py-20 bg-white">
      <Container>
        <SectionHeader
          title="Kemudahan Pembayaran untuk Anda"
          subtitle="Berbagai opsi pembayaran untuk kenyamanan Anda"
        />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Insurance Partners */}
          <div className="bg-background rounded-3xl p-8">
            <h3 className="text-xl font-bold text-secondary mb-6 text-center">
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
              <Button variant="outline" size="sm">
                Cek apakah asuransi Anda tercover
              </Button>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="bg-background rounded-3xl p-8">
            <h3 className="text-xl font-bold text-secondary mb-6 text-center">
              Metode Pembayaran
            </h3>

            <div className="space-y-6">
              {/* Cash */}
              <div className="bg-white rounded-xl p-4">
                <h4 className="font-semibold text-secondary mb-2">Tunai</h4>
                <p className="text-sm text-gray-500">
                  Pembayaran langsung di kasir klinik
                </p>
              </div>

              {/* Cards */}
              <div className="bg-white rounded-xl p-4">
                <h4 className="font-semibold text-secondary mb-3">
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
                <h4 className="font-semibold text-secondary mb-3">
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
                <h4 className="font-semibold text-secondary mb-3">
                  Cicilan 0% hingga 12 bulan
                </h4>
                <div className="flex flex-wrap gap-2">
                  {paymentMethods.installment.map((bank, index) => (
                    <span
                      key={index}
                      className="bg-primary/10 px-3 py-1 rounded-lg text-sm text-primary font-medium"
                    >
                      {bank}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Insurance;
