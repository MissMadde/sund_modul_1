
**Question: Write down the URL of the products endpoint and three fields that every product has.**

**Answer:**

https://api.practicesoftwaretesting.com/products
- id
- name
- price 

**Question: The website and the API show the same products. Why?**

**Answer:**
Both have the same backend data? The store fetches from the API.

**Question: Run npx playwright show-report . What do you see? How can this report help you when a test fails?**

**Answer:**
I see a test report with data of all tests, passed, failed, flaky and skipped.
If i click on one test it gives me the test chain like in github actions, and gives me more details about the test.

**Question: Which status code did you get for the product that does not exist? Is this the code you expected? Why?**

**Answer:**
i got 404 and i expected 404. In rest APIs "404 not found" is default http status code for when the requested id does not exist.
