import { expect } from "@playwright/test";

export class PracticeForm {
  /**
   * @param {import("@playwright/test").Page} page
   */

  constructor(page) {
    this.page = page;
    this.url = "https://demoqa.com/automation-practice-form";

    this.firstName = page.locator("#firstName");
    this.lastName = page.locator("#lastName");
    this.mobileNumber = page.locator("#userNumber");

    this.genderLabel = (gender) =>
      page.locator("label.custom-control-label", {
        hasText: new RegExp(`^${gender}$`, "i"),
      });

    this.submitButton = page.locator("#submit");

    this.successModalTitle = page.locator("#example-modal-sizes-title-lg");
    this.modalBody = page.locator(".modal-body");
    this.resultTableBody = page.locator(".table-responsive tbody");
  }

  async open() {
    await this.page.goto(this.url, { waitUntil: "domcontentloaded", timeout: 60_000 });
    await this.page.evaluate(() => window.scrollTo(0, 400));
  }

  /**
   * @param {{ firstName: string; lastName: string; mobileNumber: string; gender: 'Male'|'Female'|'Other'|string }} data
   */
  async fillForm(data) {
    const { firstName, lastName, mobileNumber, gender } = data;

    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.genderLabel(gender).click();
    await this.mobileNumber.fill(mobileNumber);
  }

  async submit() {
    await expect(this.submitButton).toBeVisible();
    await this.submitButton.scrollIntoViewIfNeeded();
    await this.submitButton.click();
  }

  async expectSuccessModalVisible() {
    await expect(this.successModalTitle).toHaveText("Thanks for submitting the form");
  }

  async expectSubmittedData(data) {
    const { firstName, lastName, gender, mobileNumber } = data;

    await expect(this.resultTableBody).toContainText(`${firstName} ${lastName}`);
    await expect(this.resultTableBody).toContainText(gender);
    await expect(this.resultTableBody).toContainText(mobileNumber);
  }

  async expectSuccessModalNotVisible() {
    await expect(this.successModalTitle).not.toBeVisible();
  }

  async expectMobileInvalid() {
    const isValid = await this.mobileNumber.evaluate((el) => el.checkValidity());
    expect(isValid).toBeFalsy();
  }
}
