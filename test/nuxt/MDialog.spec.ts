import MDialog from "@/components/M/Dialog/index.vue";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { mount, shallowMount, type VueWrapper } from "@vue/test-utils";

let wrapper: VueWrapper | undefined;

beforeAll(() => {
  const viewport = Object.assign(new EventTarget(), { width: 1024, height: 768, offsetLeft: 0, offsetTop: 0, scale: 1 });
  vi.stubGlobal("visualViewport", viewport);
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  document.body.innerHTML = "";
});

describe("Default", () => {
  it("should exist", () => {
    wrapper = shallowMount(MDialog);
    expect(wrapper.exists()).toBe(true);
  });

  it("should render the default activator button", () => {
    wrapper = mount(MDialog, { attrs: { "button:text": "Abrir" } });
    expect(wrapper.findComponent({ name: "VBtn" }).exists()).toBe(true);
  });

  it("should replace the default button with the activator slot", () => {
    wrapper = mount(MDialog, {
      slots: { activator: "<button class='meu-ativador'>x</button>" },
    });
    expect(wrapper.find(".meu-ativador").exists()).toBe(true);
    expect(wrapper.findComponent({ name: "VBtn" }).exists()).toBe(false);
  });

  it("should have the expected defaults", () => {
    wrapper = mount(MDialog);
    const dialog = wrapper.findComponent({ name: "VDialog" });
    expect(dialog.props("scrim")).toBeTruthy();
    expect(dialog.props("zIndex")).toBe(2400);
    expect(dialog.props("persistent")).toBe(false);
  });
});

describe("Slots", () => {
  it("should render title, text and actions slots in the body", () => {
    wrapper = mount(MDialog, {
      attachTo: document.body,
      props: { modelValue: true, eager: true },
      slots: {
        title: "<span class='dlg-title'>Titulo</span>",
        text: "<span class='dlg-text'>Texto</span>",
        actions: "<span class='dlg-actions'>Acoes</span>",
      },
    });
    expect(document.body.querySelector(".dlg-title")?.textContent).toBe("Titulo");
    expect(document.body.querySelector(".dlg-text")?.textContent).toBe("Texto");
    expect(document.body.querySelector(".dlg-actions")?.textContent).toBe("Acoes");
  });

  it("should pass isActive to the slots", () => {
    wrapper = mount(MDialog, {
      attachTo: document.body,
      props: { modelValue: true, eager: true },
      slots: {
        actions: `<template #actions="{ isActive }"><span class="dlg-active">{{ isActive }}</span></template>`,
      },
    });
    expect(document.body.querySelector(".dlg-active")?.textContent).toContain("true");
  });
});

describe("Button attrs", () => {
  it("should apply button:text to the activator button", () => {
    wrapper = mount(MDialog, { attrs: { "button:text": "Abrir" } });
    expect(wrapper.findComponent({ name: "VBtn" }).text()).toContain("Abrir");
  });
});
