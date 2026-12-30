export function buyerFaq(ru: boolean) {
  return ru ? [
    {
      question: "Можно ли запросить фирменную упаковку без готового макета?",
      answer: "Да. Выберите тип упаковки и опишите пожелания. Макет, минимальную партию и возможность изготовления согласуем до серийного производства.",
    },
    {
      question: "Можно ли узнать размеры упаковки до заказа?",
      answer: "Да, для предварительного расчёта доставки и места на складе. Точные размеры зависят от модели и согласованной упаковки.",
    },
    {
      question: "Что делать, если я не знаю, какие условия поставки выбрать?",
      answer: "В разделе 04 нажмите «Помогите выбрать» или выберите «Нужна рекомендация». Укажите пункт назначения в разделе 09. Окончательные условия согласуем в коммерческом предложении.",
    },
    {
      question: "Можно ли одновременно запросить PI, CI, упаковочный лист и сертификат происхождения?",
      answer: "Да. Укажите нужные документы. TPKELE уточнит, какие из них доступны и на каком этапе заказа или отгрузки.",
    },
    {
      question: "Какие файлы можно прикрепить?",
      answer: "До трёх файлов размером не более 1 МБ каждый, всего до 3 МБ. Поддерживаются PDF, XLSX, XLS, CSV, PNG, JPG, JPEG и WebP. Чертёж из САПР сначала сохраните как PDF или изображение.",
    },
  ] : [
    {
      question: "Can I request custom packaging before I have final artwork?",
      answer: "Yes. Select the packaging type first and describe your intended style. Final artwork, MOQ and feasibility are confirmed before mass production.",
    },
    {
      question: "Can I request packing dimensions before placing the order?",
      answer: "Yes. This is useful for freight estimates, warehouse planning and container analysis. Final values follow the confirmed product and packaging combination.",
    },
    {
      question: "What if I do not know which Incoterm to choose?",
      answer: "Use the Help Me Choose tool or select Not Sure. The recommendation is only a starting point; the final Incoterm\u00ae basis is confirmed in the quotation.",
    },
    {
      question: "Can I select PI, CI, Packing List and Certificate of Origin together?",
      answer: "Yes. Select all documents you expect to need. TPKELE can clarify which are relevant at each order and shipment stage.",
    },
    {
      question: "What files can I upload?",
      answer: "Attach up to 3 files of 1 MB each, 3 MB total. Use PDF, XLSX, XLS, CSV, PNG, JPG/JPEG or WebP. For a CAD drawing, export a PDF or image first.",
    },
  ];
}
