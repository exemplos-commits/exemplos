/* =====================================================================
   FORM.JS  —  Validação completa, máscaras, feedback em tempo real,
   sanitização, proteção antispam (honeypot + tempo) e envio simulado.
   Pronto para integrar com backend/serviço de e-mail.
   ===================================================================== */
import { $, $$, toast, sanitize, whatsappLink } from './utils.js';

/* ---------------------------------------------------------------- */
/* Máscaras                                                         */
/* ---------------------------------------------------------------- */
function maskPhone(v) {
  const d = v.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 10) {
    return d.replace(/(\d{0,2})(\d{0,4})(\d{0,4})/, (_, a, b, c) =>
      [a && `(${a}`, a.length === 2 ? ') ' : '', b, c && `-${c}`].join('')).trim();
  }
  return d.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
}

/* ---------------------------------------------------------------- */
/* Regras de validação por campo                                    */
/* ---------------------------------------------------------------- */
const rules = {
  nome:    (v) => v.trim().length >= 3 || 'Informe seu nome completo.',
  email:   (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || 'Digite um e-mail válido.',
  telefone:(v) => v.replace(/\D/g, '').length >= 10 || 'Telefone incompleto.',
  evento:  (v) => v !== '' || 'Selecione o tipo de evento.',
  convidados: (v) => (v === '' || Number(v) > 0) || 'Quantidade inválida.',
  data:    (v) => {
    if (!v) return 'Escolha uma data.';
    const chosen = new Date(v + 'T00:00');
    const today = new Date(); today.setHours(0, 0, 0, 0);
    return chosen >= today || 'A data deve ser futura.';
  },
};

function validateField(field) {
  const input = field.querySelector('input, select, textarea');
  if (!input) return true;
  const name = input.name;
  const required = input.hasAttribute('required');
  const value = input.value;

  // Campo opcional e vazio → ok
  if (!required && value.trim() === '' && !rules[name]) { setState(field, null); return true; }

  let result = true;
  if (required && value.trim() === '') result = 'Campo obrigatório.';
  else if (rules[name]) result = rules[name](value);

  if (result === true) { setState(field, true); return true; }
  setState(field, false, result);
  return false;
}

function setState(field, ok, msg = '') {
  field.classList.toggle('is-valid', ok === true);
  field.classList.toggle('is-invalid', ok === false);
  const err = field.querySelector('.field__error');
  if (err) err.textContent = ok === false ? msg : '';
}

/* ---------------------------------------------------------------- */
/* Inicialização                                                    */
/* ---------------------------------------------------------------- */
export function initForm() {
  const form = $('#orcamento-form');
  if (!form) return;

  const loadedAt = Date.now(); // proteção antispam por tempo

  // Máscara de telefone/whatsapp em tempo real
  $$('input[data-mask="phone"]', form).forEach((input) => {
    input.addEventListener('input', () => { input.value = maskPhone(input.value); });
  });

  // Data mínima = hoje
  const dateInput = form.querySelector('input[type="date"]');
  if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];

  // Validação em tempo real (ao sair do campo)
  $$('.field', form).forEach((field) => {
    const input = field.querySelector('input, select, textarea');
    input?.addEventListener('blur', () => validateField(field));
    input?.addEventListener('input', () => {
      if (field.classList.contains('is-invalid')) validateField(field);
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Honeypot: se preenchido, é bot → aborta silenciosamente
    const hp = form.querySelector('.hp-field input');
    if (hp && hp.value !== '') return;

    // Tempo mínimo de preenchimento (bots enviam instantaneamente)
    if (Date.now() - loadedAt < 2500) {
      toast('Calma aí! Confira os campos e tente novamente.', 'err');
      return;
    }

    // Consentimento LGPD
    const consent = form.querySelector('#consent');
    if (consent && !consent.checked) {
      toast('É preciso aceitar a Política de Privacidade.', 'err');
      consent.focus();
      return;
    }

    // Valida todos os campos
    const fields = $$('.field', form);
    let firstInvalid = null;
    const allValid = fields.reduce((acc, field) => {
      const ok = validateField(field);
      if (!ok && !firstInvalid) firstInvalid = field;
      return acc && ok;
    }, true);

    if (!allValid) {
      toast('Revise os campos destacados.', 'err');
      firstInvalid?.querySelector('input, select, textarea')?.focus();
      return;
    }

    // Coleta e sanitiza os dados
    const data = {};
    new FormData(form).forEach((val, key) => { data[key] = sanitize(String(val).trim()); });

    // Estado de envio
    const submitBtn = form.querySelector('[type="submit"]');
    const original = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Enviando…';

    try {
      /* ---------------------------------------------------------
         INTEGRAÇÃO COM BACKEND (exemplo):
         await fetch('/api/orcamento', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify(data),
         });
         Enquanto não há backend, simulamos o envio e oferecemos
         um atalho de WhatsApp já preenchido com os dados.
      --------------------------------------------------------- */
      await new Promise((r) => setTimeout(r, 900));

      // Monta mensagem de WhatsApp com o resumo do pedido
      const msg =
        `Olá! Gostaria de um orçamento 🎉\n\n` +
        `Nome: ${data.nome}\nTelefone: ${data.telefone}\n` +
        `Evento: ${data.evento}\nConvidados: ${data.convidados || '—'}\n` +
        `Data: ${data.data || '—'}  Horário: ${data.horario || '—'}\n` +
        `Tema: ${data.tema || '—'}\nObs.: ${data.observacoes || '—'}`;
      // Guarda para a página de agradecimento abrir o WhatsApp
      try { sessionStorage.setItem('euv-whats', whatsappLink(msg)); } catch {}

      form.reset();
      fields.forEach((f) => setState(f, null));
      window.location.href = 'obrigado.html';
    } catch (err) {
      toast('Ops! Não foi possível enviar. Tente pelo WhatsApp.', 'err');
      submitBtn.disabled = false;
      submitBtn.innerHTML = original;
    }
  });
}
