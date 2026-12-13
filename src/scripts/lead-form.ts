const PHONE_PATTERN = /^(1[3-9]\d{9}|[a-zA-Z][-_a-zA-Z0-9]{5,19})$/;

function fieldValue(form: HTMLFormElement, name: string): string {
  const el = form.elements.namedItem(name);
  if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
    return el.value.trim();
  }
  return '';
}

export function initLeadForm(): void {
  const form = document.getElementById('lead-form');
  if (!(form instanceof HTMLFormElement)) return;

  const status = document.getElementById('lead-status');
  const statusTitle = document.getElementById('lead-status-title');

  // 从 URL 预选产品：/demo?product=archive|filing|custom|all
  const params = new URLSearchParams(window.location.search);
  const preset = params.get('product') ?? (params.get('intent') === 'custom' ? 'custom' : null);
  if (preset) {
    const radio = form.querySelector<HTMLInputElement>(`input[name="product"][value="${preset}"]`);
    if (radio) radio.checked = true;
  }

  const errors: Array<{ input: HTMLElement; error: HTMLElement; message: string }> = [];

  function fail(input: HTMLElement, errorId: string, message: string): void {
    input.setAttribute('aria-invalid', 'true');
    const error = document.getElementById(errorId);
    if (error) {
      error.textContent = message;
      error.hidden = false;
      errors.push({ input, error, message });
    }
  }

  function clearErrors(): void {
    errors.length = 0;
    form
      ?.querySelectorAll<HTMLElement>('[aria-invalid="true"]')
      .forEach((el) => el.removeAttribute('aria-invalid'));
    form?.querySelectorAll<HTMLElement>('.field-error').forEach((el) => {
      el.hidden = true;
      el.textContent = '';
    });
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();
    if (status) status.hidden = true;

    const name = fieldValue(form, 'name');
    const org = fieldValue(form, 'org');
    const phone = fieldValue(form, 'phone');
    const product = form.querySelector<HTMLInputElement>('input[name="product"]:checked');
    const consent = form.querySelector<HTMLInputElement>('#lead-consent');

    const nameInput = document.getElementById('lead-name');
    const orgInput = document.getElementById('lead-org');
    const phoneInput = document.getElementById('lead-phone');
    const productInput = form.querySelector<HTMLInputElement>('input[name="product"]');

    if (!name && nameInput) {
      fail(nameInput, 'lead-name-error', '请填写您的称呼');
    } else if (name.length > 20 && nameInput) {
      fail(nameInput, 'lead-name-error', '称呼请控制在 20 个字以内');
    }

    if (!org && orgInput) {
      fail(orgInput, 'lead-org-error', '请填写律所或机构名称');
    } else if (org.length > 50 && orgInput) {
      fail(orgInput, 'lead-org-error', '机构名称请控制在 50 个字以内');
    }

    if (!phone && phoneInput) {
      fail(phoneInput, 'lead-phone-error', '请填写联系电话或微信号');
    } else if (!PHONE_PATTERN.test(phone) && phoneInput) {
      fail(phoneInput, 'lead-phone-error', '请填写 11 位手机号或 6 位以上微信号');
    }

    if (!product && productInput) {
      fail(productInput, 'lead-product-error', '请选择感兴趣的产品或服务');
    }

    if (!consent?.checked && consent) {
      fail(consent, 'lead-consent-error', '请先阅读并勾选隐私政策');
    }

    if (errors.length > 0) {
      const first = errors[0];
      first.input.focus();
      return;
    }

    // 本期不接后端：只提示联系渠道，不发任何请求。
    if (status) {
      status.hidden = false;
      if (statusTitle) {
        statusTitle.textContent = '信息校验通过 · 表单暂未接入在线提交';
      }
      status.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
}
