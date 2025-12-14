import { test } from "@playwright/test";
import { PracticeForm } from "../pages/practiceForm";
import { validUserFemale, validUserMale, invalidUserMissingMobile } from "../test-data/user";

test.describe("Practice Form - Happy Path", () => {
  for (const userData of [validUserMale, validUserFemale]) {
    test(`TC01 - Submit form successfully for ${userData.gender} @regression`, async ({ page }) => {
      const Form = new PracticeForm(page);

      await Form.open();
      await Form.fillForm({
        ...userData,
      });
      await Form.submit();
      await Form.expectSuccessModalVisible();
      await Form.expectSubmittedData(userData);
    });
  }
});

test("TC02 - Validation: missing mobile", async ({ page }) => {
  const Form = new PracticeForm(page);

  await Form.open();
  await Form.fillForm({
    ...invalidUserMissingMobile,
  });
  await Form.submit();
  await Form.expectSuccessModalNotVisible();
  await Form.expectMobileInvalid();
});

test("TC03 - Validation: invalid mobile (less than 10 digits)", async ({ page }) => {
  const Form = new PracticeForm(page);

  await Form.open();
  await Form.fillForm({
    ...validUserMale,
    mobileNumber: "81234", // invalid (<10 digits)
  });

  await Form.submit();
  await Form.expectSuccessModalNotVisible();
  await Form.expectMobileInvalid();
});
